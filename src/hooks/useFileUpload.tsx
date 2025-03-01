import client from "@/lib/apollo-client";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { INITIATE_FILE_UPLOAD, useFileUploadInit } from "./graphql/queries/admin/useFileUploadInit";

const useFileUpload = () => {
  const [loading, setLoading] = useState(false);

  async function initiateFileUpload(file: File) {
    setLoading(true);
    const { data } = await client.query({
      query: INITIATE_FILE_UPLOAD,
      variables: {
        contentType: {
          fileType: file.type,
        },
      },
    });
    const result = await uploadFile(data?.initiateFileUpload.data, file);
    return result;
  }

  async function uploadFile(arg: { fileLocation: string; signedUrl: string }, file: File) {
    try {
      setLoading(true);
      const endpoint = arg?.signedUrl;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "PUT",
          body: await file.arrayBuffer(),
        });

        if (!response.ok) {
          throw new Error("File upload failed");
        }
        toast.success("File uploaded successfully");
        return arg.fileLocation;
      }
      return null;
    } catch (error) {
      toast.error("File upload failed");
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { initiateFileUpload, loading };
};

export default useFileUpload;
