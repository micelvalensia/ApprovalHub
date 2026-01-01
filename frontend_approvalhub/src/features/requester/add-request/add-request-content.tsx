"use client";

import { HeaderPage } from "@/components/header-page";
import { ArrowLeft } from "lucide-react";
import { useState, useCallback } from "react";
import { AddForm } from "./components/add-form";
import { PreviewFile } from "./components/preview-file";
import Link from "next/link";

export function AddRequestContent() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFilesChange = useCallback((files: File[]) => {
    setSelectedFiles(files);
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-10">
        <Link href={"/requester/my-request"}>
          <ArrowLeft />
        </Link>
        <HeaderPage
          title="Create new Request"
          subtitle="fill the form below to create a new request"
        />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <AddForm
          selectedFiles={selectedFiles}
          onFilesChange={handleFilesChange}
        />
        <PreviewFile files={selectedFiles} onRemove={handleRemoveFile} />
      </div>
    </div>
  );
}
