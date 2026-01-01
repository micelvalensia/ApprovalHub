"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileImage, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

interface PreviewFileProps {
  files: File[];
  onRemove: (index: number) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function getFileType(file: File): string {
  const ext = file.name.split(".").pop()?.toUpperCase() || "";
  if (file.type.startsWith("image/"))
    return file.type.split("/")[1].toUpperCase();
  if (file.type === "application/pdf") return "PDF";
  return ext;
}

function isImageFile(file: File): boolean {
  return file.type.startsWith("image/");
}

function isPdfFile(file: File): boolean {
  return file.type === "application/pdf";
}

export function PreviewFile({ files, onRemove }: PreviewFileProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Clamp selectedIndex to valid range
  const safeIndex =
    files.length > 0 ? Math.min(selectedIndex, files.length - 1) : 0;
  const selectedFile = files[safeIndex];

  const previewUrl = useMemo(() => {
    if (
      selectedFile &&
      (isImageFile(selectedFile) || isPdfFile(selectedFile))
    ) {
      return URL.createObjectURL(selectedFile);
    }
    return null;
  }, [selectedFile]);

  const thumbnails = useMemo(() => {
    return files.map((file) => {
      if (isImageFile(file)) {
        return URL.createObjectURL(file);
      }
      return null;
    });
  }, [files]);

  // Empty state
  if (files.length === 0) {
    return (
      <Card className="border border-slate-300 rounded-lg bg-white p-6 gap-0">
        <CardHeader className="px-0">
          <CardTitle className="text-xl">Preview File</CardTitle>
        </CardHeader>
        <CardContent className="px-0 mt-5">
          <div className="relative w-full aspect-video bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
            <div className="text-center text-gray-400">
              <FileImage className="w-16 h-16 mx-auto mb-3" />
              <p className="text-sm">Belum ada file yang dipilih</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-slate-300 rounded-lg bg-white p-6 gap-0">
      <CardHeader className="px-0">
        <CardTitle className="text-xl">Preview File</CardTitle>
      </CardHeader>
      <CardContent className="px-0 mt-5">
        {/* Main Preview */}
        <div className="relative w-full aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
          {previewUrl && isImageFile(selectedFile) ? (
            <Image
              src={previewUrl}
              alt={selectedFile.name}
              fill
              className="object-contain"
            />
          ) : previewUrl && isPdfFile(selectedFile) ? (
            <iframe
              src={previewUrl}
              title={selectedFile.name}
              className="w-full h-full"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <p className="text-lg font-medium">
                  {getFileType(selectedFile)}
                </p>
                <p className="text-sm">Preview tidak tersedia</p>
              </div>
            </div>
          )}
        </div>

        {/* File Info */}
        <div className="border-l-4 border-blue-500 pl-3 mb-4">
          <p className="font-medium text-gray-800">{selectedFile.name}</p>
          <p className="text-sm text-gray-500">
            Size: {formatFileSize(selectedFile.size)} &nbsp;&nbsp; Type:{" "}
            {getFileType(selectedFile)}
          </p>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 flex-wrap">
          {files.map((file, index) => (
            <div
              key={index}
              className={`relative w-16 h-16 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                safeIndex === index
                  ? "border-blue-500 ring-2 ring-blue-200"
                  : "border-transparent hover:border-gray-300"
              }`}
              onClick={() => setSelectedIndex(index)}
            >
              {thumbnails[index] ? (
                <Image
                  src={thumbnails[index]}
                  alt={file.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full bg-gray-200">
                  <span className="text-xs text-gray-600">
                    {getFileType(file)}
                  </span>
                </div>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(index);
                  if (safeIndex >= files.length - 1 && safeIndex > 0) {
                    setSelectedIndex(safeIndex - 1);
                  }
                }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
