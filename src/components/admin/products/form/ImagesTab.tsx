"use client";

import React from "react";
import ImageUploader from "@/components/admin/products/ImageUploader";
import { useProductForm } from "./ProductFormContext";

export function ImagesTab() {
  const { state, actions } = useProductForm();

  return (
    <div className="rounded-[12px] border border-brand-100 bg-bg-page p-5">
      <ImageUploader
        images={state.images}
        onChange={actions.setImages}
        folder={`products/${state.slug || "draft"}`}
        multiple
      />
    </div>
  );
}
