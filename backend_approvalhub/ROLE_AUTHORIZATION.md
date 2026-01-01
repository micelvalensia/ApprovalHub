# Role Authorization System

Sistem authorization berbasis role dengan 3 level: **ADMIN**, **APPROVER**, dan **REQUESTER**.

## Available Roles

```javascript
export const ROLES = {
  ADMIN: "ADMIN", // Level 3 - Highest permission
  APPROVER: "APPROVER", // Level 2 - Medium permission
  REQUESTER: "REQUESTER", // Level 1 - Basic permission
};
```

## Role Hierarchy

```
ADMIN (Level 3)
├── Semua permission APPROVER
├── Manage users (CRUD)
├── Manage departments
├── Delete any data
└── Access all endpoints

APPROVER (Level 2)
├── Semua permission REQUESTER
├── Approve/reject requests
├── View all requests
├── Access reports & analytics
└── Manage requests from REQUESTER

REQUESTER (Level 1)
├── Create requests
├── View own requests
├── Update own profile
└── Basic user operations
```

## Middleware Functions

### 1. Basic Role Authorization

```javascript
import { authorizeRoles, ROLES } from "./middlewares/role-auth.js";

// Specific roles only
router.get(
  "/admin-only",
  authenticate,
  authorizeRoles(ROLES.ADMIN),
  controller,
);
router.get(
  "/multi-role",
  authenticate,
  authorizeRoles(ROLES.ADMIN, ROLES.APPROVER),
  controller,
);
```

### 2. Shorthand Middlewares

```javascript
import {
  adminOnly,
  approverOnly,
  requesterOnly,
  adminOrApprover,
  approverOrRequester,
  allRoles,
} from "./middlewares/role-auth.js";

// Single role
router.delete("/users/:id", authenticate, adminOnly(), deleteUserController);
router.post(
  "/requests",
  authenticate,
  requesterOnly(),
  createRequestController,
);
router.put("/approve/:id", authenticate, approverOnly(), approveController);

// Multiple roles
router.get("/reports", authenticate, adminOrApprover(), getReportsController);
router.get(
  "/history",
  authenticate,
  approverOrRequester(),
  getHistoryController,
);

// All authenticated users
router.get("/profile", authenticate, allRoles(), getProfileController);
```

### 3. Minimum Role Level

```javascript
import { authorizeMinimumRole, ROLES } from "./middlewares/role-auth.js";

// Requires APPROVER level or higher (APPROVER, ADMIN)
router.get(
  "/settings",
  authenticate,
  authorizeMinimumRole(ROLES.APPROVER),
  controller,
);
```

### 4. Owner or Higher Role

```javascript
import { authorizeOwnerOrHigherRole } from "./middlewares/role-auth.js";

// User can access own data, or higher role can access any data
router.get(
  "/requests/:userId",
  authenticate,
  authorizeOwnerOrHigherRole("userId"),
  controller,
);
router.put(
  "/profile/:userId",
  authenticate,
  authorizeOwnerOrHigherRole("userId"),
  controller,
);
```

## Usage Examples

### User Management Routes

```javascript
// Admin only - Full user management
router.get("/users", authenticate, adminOnly(), getAllUsersController);
router.post("/users", authenticate, adminOnly(), createUserController);
router.put("/users/:id", authenticate, adminOnly(), updateUserController);
router.delete("/users/:id", authenticate, adminOnly(), deleteUserController);

// Admin or Approver - View users
router.get(
  "/users/list",
  authenticate,
  adminOrApprover(),
  getUserListController,
);
```

### Request Management Routes

```javascript
// Requester - Create and view own requests
router.post(
  "/requests",
  authenticate,
  requesterOnly(),
  createRequestController,
);
router.get(
  "/requests/my",
  authenticate,
  requesterOnly(),
  getMyRequestsController,
);

// Approver - Manage approvals
router.get(
  "/requests/pending",
  authenticate,
  approverOnly(),
  getPendingController,
);
router.put(
  "/requests/:id/approve",
  authenticate,
  approverOnly(),
  approveController,
);
router.put(
  "/requests/:id/reject",
  authenticate,
  approverOnly(),
  rejectController,
);

// Admin - Full request management
router.get(
  "/requests/all",
  authenticate,
  adminOnly(),
  getAllRequestsController,
);
router.delete(
  "/requests/:id",
  authenticate,
  adminOnly(),
  deleteRequestController,
);
```

### Department Management Routes

```javascript
// Admin only - Full department management
router.post(
  "/departments",
  authenticate,
  adminOnly(),
  createDepartmentController,
);
router.put(
  "/departments/:id",
  authenticate,
  adminOnly(),
  updateDepartmentController,
);
router.delete(
  "/departments/:id",
  authenticate,
  adminOnly(),
  deleteDepartmentController,
);

// Admin or Approver - View departments
router.get(
  "/departments",
  authenticate,
  adminOrApprover(),
  getDepartmentsController,
);
```

## Error Responses

### 401 Unauthorized

```json
{
  "success": false,
  "message": "Unauthorized: Token tidak valid"
}
```

### 403 Forbidden

```json
{
  "success": false,
  "message": "Forbidden: Role REQUESTER tidak memiliki akses ke endpoint ini"
}
```

## Implementation Steps

1. **Import middleware**

```javascript
import { authenticate } from "./middlewares/token.js";
import {
  adminOnly,
  approverOnly,
  requesterOnly,
} from "./middlewares/role-auth.js";
```

2. **Apply to routes**

```javascript
router.get("/protected", authenticate, adminOnly(), controller);
```

3. **Ensure JWT contains role**

```javascript
// In token generation
const payload = {
  id: user.id,
  username: user.username,
  email: user.email,
  role: user.role, // Must include role
};
```

## Best Practices

1. **Always use authenticate first**

```javascript
// ✅ Correct
router.get("/admin", authenticate, adminOnly(), controller);

// ❌ Wrong
router.get("/admin", adminOnly(), controller);
```

2. **Use appropriate role level**

```javascript
// ✅ Use specific roles when needed
router.delete("/users/:id", authenticate, adminOnly(), controller);

// ✅ Use combined roles when appropriate
router.get("/reports", authenticate, adminOrApprover(), controller);
```

3. **Consider ownership**

```javascript
// ✅ Allow users to access own data
router.get(
  "/profile/:userId",
  authenticate,
  authorizeOwnerOrHigherRole("userId"),
  controller,
);
```

4. **Validate role in database**

```javascript
// Ensure user role in database matches JWT role
const user = await User.findById(req.user.id);
if (user.role !== req.user.role) {
  throw new ApiError(403, "Role mismatch");
}
```
