# Dokumentasi Sistem Authentication

## Overview

Sistem authentication ini menggunakan **JWT (JSON Web Token)** dengan dua jenis token:

- **Access Token**: Token berumur pendek (15 menit) untuk akses API
- **Refresh Token**: Token berumur panjang (7 hari) untuk generate access token baru

## Arsitektur

### Storage Strategy

- **Access Token**: Disimpan di `localStorage` (bisa diakses JavaScript)
- **Refresh Token**: Disimpan di `httpOnly cookie` (tidak bisa diakses JavaScript, lebih aman)

### Kenapa Pakai 2 Token?

**Access Token (15 menit):**

- Dikirim di setiap request via header `Authorization: Bearer <token>`
- Kalau dicuri, hanya valid 15 menit
- Expired cepat = lebih aman

**Refresh Token (7 hari):**

- Hanya digunakan untuk generate access token baru
- Disimpan di httpOnly cookie = tidak bisa diakses JavaScript = aman dari XSS attack
- Kalau access token expired, refresh token digunakan untuk dapat token baru tanpa login ulang

---

## Backend Implementation

### 1. Token Middleware (`backend/src/middlewares/token.js`)

#### `generateToken(user)`

```javascript
const payload = {
  id: user.id,
  username: user.username,
  email: user.email,
  role: user.role,
};

const token = jwt.sign(payload, process.env.JWT_SECRET, {
  expiresIn: "15m",
});
```

**Fungsi**: Generate access token dengan data user
**Payload**: Berisi id, username, email, role
**Expiry**: 15 menit

#### `generateRefreshToken(user)`

```javascript
const payload = {
  id: user.id,
};

return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
  expiresIn: "7d",
});
```

**Fungsi**: Generate refresh token
**Payload**: Hanya berisi id (minimal data)
**Expiry**: 7 hari

#### `verifyToken(token)`

```javascript
try {
  return jwt.verify(token, process.env.JWT_SECRET);
} catch (error) {
  throw new ApiError(401, "Token tidak valid atau sudah expired");
}
```

**Fungsi**: Verify access token
**Return**: Decoded payload (user data)
**Error**: Throw 401 kalau token invalid/expired

#### `verifyRefreshToken(token)`

```javascript
try {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
} catch (error) {
  throw new ApiError(401, "Refresh token tidak valid atau sudah expired");
}
```

**Fungsi**: Verify refresh token
**Return**: Decoded payload
**Error**: Throw 401 kalau token invalid/expired

#### `authenticate` (Middleware)

```javascript
export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Token tidak ditemukan");
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);

    req.user = decoded; // Attach user data ke request
    next();
  } catch (error) {
    next(error);
  }
};
```

**Fungsi**: Middleware untuk protect route
**Flow**:

1. Ambil token dari header `Authorization: Bearer <token>`
2. Verify token
3. Attach user data ke `req.user`
4. Lanjut ke controller

**Cara Pakai**:

```javascript
router.get("/profile", authenticate, controller);
```

#### `authorize(...allowedRoles)` (Middleware)

```javascript
export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        throw new ApiError(401, "Unauthorized");
      }

      if (allowedRoles.length && !allowedRoles.includes(req.user.role)) {
        throw new ApiError(403, "Forbidden: Anda tidak memiliki akses");
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
```

**Fungsi**: Middleware untuk check role user
**Flow**:

1. Cek apakah user sudah authenticated
2. Cek apakah role user ada di `allowedRoles`
3. Kalau tidak sesuai → throw 403 Forbidden

**Cara Pakai**:

```javascript
// Hanya admin
router.get("/admin", authenticate, authorize("ADMIN"), controller);

// Admin atau Approver
router.get("/data", authenticate, authorize("ADMIN", "APPROVER"), controller);
```

---

### 2. Auth Service (`backend/src/features/auth/auth-service.js`)

#### `loginService(email, password)`

```javascript
export const loginService = async (email, password) => {
  // 1. Cari user by email
  const user = await prismaClient.user.findFirst({
    where: { email },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // 2. Verify password
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid Username or Password");
  }

  // 3. Generate tokens
  const token = generateToken(user);
  const refresh_token = generateRefreshToken(user);

  // 4. Simpan refresh token ke database
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 hari

  await prismaClient.refreshToken.create({
    data: {
      token: refresh_token,
      user_id: user.id,
      expires_at: expiresAt,
    },
  });

  return { token, refresh_token };
};
```

**Flow**:

1. Cari user by email
2. Verify password dengan bcrypt
3. Generate access token & refresh token
4. **Simpan refresh token ke database** (penting untuk validasi nanti)
5. Return kedua token

**Kenapa simpan refresh token di database?**

- Bisa revoke token (logout)
- Bisa cek apakah token masih valid
- Bisa track session user

#### `refreshTokenService(refreshToken)`

```javascript
export const refreshTokenService = async (refreshToken) => {
  // 1. Verify JWT signature & expiry
  const decoded = verifyRefreshToken(refreshToken);

  // 2. Cek apakah refresh token ada di database
  const storedToken = await prismaClient.refreshToken.findUnique({
    where: { token: refreshToken },
    include: { user: true },
  });

  if (!storedToken) {
    throw new ApiError(401, "Refresh token tidak valid");
  }

  // 3. Cek apakah token sudah expired
  if (new Date() > storedToken.expires_at) {
    // Hapus token yang expired
    await prismaClient.refreshToken.delete({
      where: { id: storedToken.id },
    });
    throw new ApiError(401, "Refresh token sudah expired");
  }

  // 4. Generate access token baru
  const newAccessToken = generateToken(storedToken.user);

  return { token: newAccessToken };
};
```

**Flow**:

1. Verify JWT signature & expiry
2. **Cek di database** apakah token masih ada (belum di-revoke)
3. Cek expiry date di database
4. Generate access token baru
5. Return access token baru

**Double Verification**:

- JWT verify: Cek signature & expiry dari JWT
- Database check: Cek apakah token belum di-revoke (logout)

#### `logoutService(refreshToken)`

```javascript
export const logoutService = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(400, "Refresh token tidak ditemukan");
  }

  // Hapus refresh token dari database
  await prismaClient.refreshToken.deleteMany({
    where: { token: refreshToken },
  });

  return { message: "Logout berhasil" };
};
```

**Flow**:

1. Hapus refresh token dari database
2. Token jadi invalid (meskipun JWT-nya masih valid)

**Kenapa hapus dari database?**

- Revoke token = user harus login ulang
- Kalau cuma hapus dari cookie, token masih bisa dipakai kalau dicuri

---

### 3. Auth Controller (`backend/src/features/auth/auth-controller.js`)

#### `loginController`

```javascript
export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { token, refresh_token } = await loginService(email, password);

    // Set refresh token di httpOnly cookie
    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 hari
    });

    // Return access token di response body
    res.status(200).json({
      success: true,
      message: "Login berhasil",
      data: { token },
    });
  } catch (error) {
    next(error);
  }
};
```

**Flow**:

1. Ambil email & password dari request body
2. Call `loginService`
3. **Set refresh token di cookie** (httpOnly, secure)
4. **Return access token di response body**

**Cookie Options**:

- `httpOnly: true` → Tidak bisa diakses JavaScript (aman dari XSS)
- `secure: true` → Hanya dikirim via HTTPS (production)
- `sameSite: "lax"` → Proteksi CSRF
- `maxAge: 7 hari` → Cookie expired setelah 7 hari

#### `refreshTokenController`

```javascript
export const refreshTokenController = async (req, res, next) => {
  try {
    // Ambil refresh token dari cookie
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
      throw new ApiError(401, "Refresh token tidak ditemukan");
    }

    const { token } = await refreshTokenService(refreshToken);

    res.status(200).json({
      success: true,
      message: "Token berhasil diperbarui",
      data: { token },
    });
  } catch (error) {
    next(error);
  }
};
```

**Flow**:

1. Ambil refresh token dari cookie (otomatis dikirim browser)
2. Call `refreshTokenService`
3. Return access token baru

**Penting**: Refresh token **tidak perlu dikirim manual** dari frontend, browser otomatis kirim cookie.

#### `getMeController`

```javascript
export const getMeController = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: req.user, // Data dari middleware authenticate
    });
  } catch (error) {
    next(error);
  }
};
```

**Fungsi**: Return data user yang sedang login
**Data**: Dari `req.user` (di-set oleh middleware `authenticate`)

#### `logoutController`

```javascript
export const logoutController = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refresh_token;

    await logoutService(refreshToken);

    // Clear cookie
    res.clearCookie("refresh_token", cookieOptions);

    res.status(200).json({
      success: true,
      message: "Logout berhasil",
    });
  } catch (error) {
    next(error);
  }
};
```

**Flow**:

1. Ambil refresh token dari cookie
2. Hapus dari database
3. Clear cookie
4. Return success

---

### 4. Auth Routes (`backend/src/features/auth/auth-routes.js`)

```javascript
router.post("/login", validate(loginValidation), loginController);
router.post("/refresh-token", refreshTokenController);
router.get("/me", authenticate, getMeController);
router.post("/logout", logoutController);
```

**Endpoints**:

- `POST /auth/login` → Login (public)
- `POST /auth/refresh-token` → Refresh access token (public, butuh cookie)
- `GET /auth/me` → Get user data (protected, butuh access token)
- `POST /auth/logout` → Logout (public, butuh cookie)

---

## Frontend Implementation

### 1. Axios Configuration (`frontend/src/lib/axios.ts`)

#### Base Configuration

```javascript
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:9300",
  withCredentials: true, // PENTING: Kirim cookie otomatis
});
```

**`withCredentials: true`**: Browser otomatis kirim cookie (refresh token) di setiap request.

#### Request Interceptor

```javascript
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);
```

**Fungsi**: Attach access token ke setiap request
**Flow**:

1. Ambil token dari localStorage
2. Set header `Authorization: Bearer <token>`
3. Kirim request

#### Response Interceptor (Auto Refresh Token)

```javascript
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Jika error 401 dan belum retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Skip refresh untuk endpoint auth tertentu
      if (
        originalRequest.url?.includes("/auth/login") ||
        originalRequest.url?.includes("/auth/register")
      ) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        // Jika sedang refresh, masukkan ke queue
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = "Bearer " + token;
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Panggil endpoint refresh token
        const { data } = await api.post("/auth/refresh-token");
        const newToken = data.data.token;

        // Simpan token baru ke localStorage
        localStorage.setItem("token", newToken);

        // Update header authorization
        api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;

        processQueue(null, newToken);

        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        // Jika refresh token gagal, clear token dan redirect
        localStorage.removeItem("token");

        // Hanya redirect kalau bukan di halaman auth
        if (!window.location.pathname.includes("/sign-in")) {
          window.location.href = "/sign-in";
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);
```

**Flow Auto Refresh Token**:

1. **Request gagal dengan 401**
   - Cek apakah sudah pernah retry (`_retry` flag)
   - Skip kalau endpoint login/register

2. **Cek apakah sedang refresh**
   - Kalau sedang refresh → masukkan request ke queue
   - Kalau belum → mulai proses refresh

3. **Proses Refresh**
   - Call `POST /auth/refresh-token`
   - Refresh token otomatis dikirim via cookie
   - Dapat access token baru

4. **Update Token**
   - Simpan token baru ke localStorage
   - Update header Authorization
   - Retry request yang gagal dengan token baru

5. **Process Queue**
   - Retry semua request yang di-queue dengan token baru

6. **Kalau Refresh Gagal**
   - Clear localStorage
   - Redirect ke sign-in

**Kenapa Pakai Queue?**
Misal ada 5 request bersamaan, semua dapat 401:

- Tanpa queue: 5 request refresh token (boros)
- Dengan queue: 1 request refresh, 4 lainnya tunggu di queue

---

### 2. Auth Utils (`frontend/src/lib/auth-utils.ts`)

```javascript
export const isAuthenticated = (): boolean => {
  if (typeof window === "undefined") return false;
  const token = localStorage.getItem("token");
  return !!token;
};

export const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
};

export const setToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("token", token);
};

export const clearAuth = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
};
```

**Fungsi**: Helper functions untuk manage token di localStorage
**SSR Safe**: Cek `typeof window` untuk avoid error di server-side rendering

---

### 3. Auth API (`frontend/src/features/auth/api/auth-api.ts`)

```javascript
export const signInApi = async (data: SignInData): Promise<SignInResponse> => {
  try {
    const response = await api.post<SignInResponse>("/auth/login", data);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getMe = async () => {
  try {
    const response = await api.get("/auth/me");
    return response.data;
  } catch (error) {
    console.error("Get me error:", error);
    throw error;
  }
};

export const logout = async (): Promise<void> => {
  try {
    await api.post("/auth/logout");
  } catch (error) {
    console.error("Logout error:", error);
  }
};
```

**Functions**:

- `signInApi`: Call login endpoint
- `getMe`: Get user data (verify session)
- `logout`: Logout user

---

### 4. useAuth Hook (`frontend/src/features/auth/hooks/use-auth.ts`)

```javascript
export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState < any > null;

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = getToken();

        // Kalau ga ada token, coba refresh dulu
        if (!token) {
          try {
            const { data } = await api.post("/auth/refresh-token");
            const newToken = data.data.token;
            setToken(newToken);

            // Setelah dapat token baru, verify
            const response = await getMe();
            setIsLoggedIn(true);
            setUser(response.data);
            setIsLoading(false);
            return;
          } catch (refreshError) {
            // Kalau refresh gagal, berarti emang belum login
            setIsLoggedIn(false);
            setUser(null);
            setIsLoading(false);
            return;
          }
        }

        // Kalau ada token, verify ke backend
        const response = await getMe();
        setIsLoggedIn(true);
        setUser(response.data);
      } catch (error) {
        setIsLoggedIn(false);
        setUser(null);
        clearAuth();
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const logout = async () => {
    try {
      await logoutApi();
      clearAuth();
      setIsLoggedIn(false);
      setUser(null);
      window.location.href = "/sign-in";
    } catch (error) {
      console.error("Logout error:", error);
      clearAuth();
      setIsLoggedIn(false);
      setUser(null);
      window.location.href = "/sign-in";
    }
  };

  return {
    isLoggedIn,
    isLoading,
    logout,
    user,
  };
};
```

**Flow Check Authentication**:

1. **Cek localStorage**
   - Ada token → verify ke backend
   - Ga ada token → coba refresh

2. **Kalau Ga Ada Token**
   - Call `/auth/refresh-token`
   - Kalau berhasil → simpan token baru → verify
   - Kalau gagal → set `isLoggedIn = false`

3. **Kalau Ada Token**
   - Call `/auth/me`
   - Kalau berhasil → set `isLoggedIn = true`
   - Kalau gagal (401) → axios interceptor auto refresh

**Kenapa Coba Refresh Kalau Ga Ada Token?**

- User mungkin punya refresh token di cookie
- Misal user clear localStorage tapi cookie masih ada
- Atau user buka tab baru (localStorage kosong tapi cookie masih ada)

---

### 5. Protected Route Component (`frontend/src/components/protected-route.tsx`)

```javascript
export const ProtectedRoute = ({
  children,
  allowedRole,
}: {
  children: React.ReactNode;
  allowedRole?: string;
}) => {
  const router = useRouter();
  const { isLoggedIn, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      console.log("Not logged in, redirecting to sign-in");
      router.replace("/sign-in");
    }
  }, [isLoggedIn, isLoading, router]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // If not logged in, don't render anything (redirect will happen)
  if (!isLoggedIn) {
    return null;
  }

  // User is logged in, render children
  return <>{children}</>;
};
```

**Flow**:

1. Call `useAuth` hook
2. Kalau loading → show spinner
3. Kalau `!isLoggedIn` → redirect ke sign-in
4. Kalau `isLoggedIn` → render children

**Cara Pakai**:

```jsx
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>
```

---

## Complete Flow Diagram

### 1. Login Flow

```
User Input Email & Password
         ↓
Frontend: POST /auth/login
         ↓
Backend: Verify credentials
         ↓
Backend: Generate access token (15m) + refresh token (7d)
         ↓
Backend: Save refresh token to database
         ↓
Backend: Set refresh token in httpOnly cookie
         ↓
Backend: Return access token in response body
         ↓
Frontend: Save access token to localStorage
         ↓
User Logged In
```

### 2. Protected Request Flow (Token Valid)

```
User Access Protected Page
         ↓
Frontend: GET /api/data
         ↓
Axios Interceptor: Add Authorization header
         ↓
Backend: Verify access token (middleware)
         ↓
Backend: Return data
         ↓
Frontend: Show data
```

### 3. Protected Request Flow (Token Expired)

```
User Access Protected Page
         ↓
Frontend: GET /api/data (with expired token)
         ↓
Backend: Verify token → 401 Unauthorized
         ↓
Axios Interceptor: Detect 401
         ↓
Axios: POST /auth/refresh-token (cookie sent automatically)
         ↓
Backend: Verify refresh token from cookie
         ↓
Backend: Check token in database
         ↓
Backend: Generate new access token
         ↓
Backend: Return new access token
         ↓
Axios: Save new token to localStorage
         ↓
Axios: Retry original request with new token
         ↓
Backend: Verify new token → Success
         ↓
Backend: Return data
         ↓
Frontend: Show data
```

### 4. Session Check Flow (Page Load)

```
User Opens Protected Page
         ↓
ProtectedRoute Component Mount
         ↓
useAuth Hook: Check localStorage
         ↓
Case 1: No Token
  ↓
  Try POST /auth/refresh-token
  ↓
  Success → Save token → Verify → Show page
  Failed → Redirect to sign-in
         ↓
Case 2: Has Token
  ↓
  GET /auth/me
  ↓
  Success → Show page
  Failed (401) → Auto refresh → Retry → Show page
```

### 5. Logout Flow

```
User Click Logout
         ↓
Frontend: POST /auth/logout (cookie sent automatically)
         ↓
Backend: Delete refresh token from database
         ↓
Backend: Clear cookie
         ↓
Frontend: Clear localStorage
         ↓
Frontend: Redirect to sign-in
```

---

## Security Features

### 1. XSS Protection

- Refresh token di httpOnly cookie → tidak bisa diakses JavaScript
- Kalau ada XSS attack, attacker tidak bisa steal refresh token

### 2. CSRF Protection

- Cookie dengan `sameSite: "lax"`
- Refresh token hanya bisa digunakan dari same site

### 3. Token Expiry

- Access token 15 menit → kalau dicuri, cuma valid sebentar
- Refresh token 7 hari → balance antara security & UX

### 4. Token Revocation

- Refresh token disimpan di database
- Bisa di-revoke kapan saja (logout)
- Meskipun JWT masih valid, kalau ga ada di database = invalid

### 5. Double Verification

- JWT signature verification
- Database check
- Kedua harus valid

---

## Common Issues & Solutions

### Issue 1: "Token tidak ditemukan" meskipun sudah login

**Penyebab**: Access token tidak tersimpan di localStorage
**Solusi**: Cek response login, pastikan token di-save dengan `setToken()`

### Issue 2: Infinite redirect loop

**Penyebab**: Protected route redirect ke sign-in, tapi sign-in juga protected
**Solusi**: Pastikan halaman auth tidak pakai `ProtectedRoute`

### Issue 3: Cookie tidak terkirim

**Penyebab**: `withCredentials: true` tidak di-set
**Solusi**: Set `withCredentials: true` di axios config

### Issue 4: CORS error dengan cookie

**Penyebab**: Backend tidak allow credentials
**Solusi**: Set CORS di backend:

```javascript
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
```

### Issue 5: Refresh token tidak work setelah restart browser

**Penyebab**: Cookie expired atau tidak persistent
**Solusi**: Set `maxAge` di cookie options

---

## Best Practices

### 1. Jangan Simpan Sensitive Data di JWT

- JWT bisa di-decode siapa saja
- Jangan simpan password, credit card, dll
- Simpan hanya id, username, email, role

### 2. Selalu Verify Token di Backend

- Jangan trust token dari frontend
- Selalu verify signature & expiry
- Check database untuk revocation

### 3. Use HTTPS di Production

- Cookie dengan `secure: true` hanya dikirim via HTTPS
- Protect dari man-in-the-middle attack

### 4. Implement Rate Limiting

- Limit login attempts
- Limit refresh token requests
- Protect dari brute force attack

### 5. Log Security Events

- Log failed login attempts
- Log token refresh
- Monitor suspicious activity

---

## Testing

### Test Login

```http
POST http://localhost:9300/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Test Protected Route

```http
GET http://localhost:9300/user/profile
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Test Refresh Token

```http
POST http://localhost:9300/auth/refresh-token
# Cookie akan otomatis dikirim
```

### Test Logout

```http
POST http://localhost:9300/auth/logout
# Cookie akan otomatis dikirim
```

---

## Environment Variables

### Backend (.env)

```env
JWT_SECRET=your-secret-key-for-access-token
JWT_REFRESH_SECRET=your-secret-key-for-refresh-token
NODE_ENV=development
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:9300
```

---

## Summary

Sistem authentication ini menggunakan **dual token strategy** dengan:

- Access token di localStorage (short-lived)
- Refresh token di httpOnly cookie (long-lived)

**Key Features**:

- Auto refresh token saat expired
- Protected routes dengan middleware
- Role-based access control
- Secure token storage
- Token revocation support

**Security**:

- XSS protection (httpOnly cookie)
- CSRF protection (sameSite cookie)
- Token expiry (15m access, 7d refresh)
- Database verification
- HTTPS support

Flow-nya seamless untuk user: login sekali, bisa akses protected pages selama 7 hari tanpa login ulang, dengan security yang tetap terjaga.
