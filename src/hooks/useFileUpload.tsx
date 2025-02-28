import React, { useState } from "react";
import { toast } from "sonner";
import { useFileUploadInit } from "./graphql/queries/admin/useFileUploadInit";

const useFileUpload = (fileType: string) => {
  const [loading, setLoading] = useState(false);
  const { isLoading, fileResponse } = useFileUploadInit(fileType || "");

  async function uploadFile(file: File) {
    try {
      setLoading(true);
      const endpoint = fileResponse?.signedUrl;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "PUT",
          headers: {
            "Content-Type": file.type,
          },
          body: await file.arrayBuffer(),
        });

        if (!response.ok) {
          throw new Error("File upload failed");
        }
        console.log(response);
        toast.success("File uploaded successfully");
      }

      return "https://example.com/uploaded-file.jpg";
    } catch (error) {
      console.log(error);
      toast.error("File upload failed");
    } finally {
      setLoading(false);
    }
  }
  return { uploadFile, loading: loading || isLoading };
};

export default useFileUpload;
