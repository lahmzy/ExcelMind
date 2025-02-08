"use client";

import { Frown } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow-md">
        <Frown className="mx-auto mb-4 text-yellow-500" size={64} />
        <h1 className="mb-4 text-3xl font-bold text-gray-800">Page Not Found</h1>
        <p className="mb-6 text-gray-600">Oops! The page you are looking for doesn&apos;t exist or has been moved.</p>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block w-full rounded-md bg-blue-500 py-2 text-white transition duration-300 hover:bg-blue-600"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
