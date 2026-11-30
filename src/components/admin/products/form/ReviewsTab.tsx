"use client";

import React from "react";
import clsx from "clsx";
import { IconCheck } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { formatDateVi } from "@/lib/format";
import { useProductForm } from "./ProductFormContext";

export function ReviewsTab() {
  const { state, actions, meta } = useProductForm();

  return (
    <div className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-4">
      {!meta.isEditing ? (
        <p className="py-8 text-center text-sm text-text-muted">
          Hãy lưu sản phẩm trước để xem và duyệt đánh giá từ khách hàng.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-brand-400">Đánh giá của khách hàng ({state.reviews.length})</h3>
              <p className="text-xs text-text-muted">
                Chỉ đánh giá đã duyệt mới hiển thị công khai trên trang chi tiết sản phẩm.
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "all", label: `Tất cả (${state.reviews.length})` },
                  {
                    id: "approved",
                    label: `Đã duyệt (${state.reviews.filter((r) => r.approved).length})`,
                  },
                  {
                    id: "pending",
                    label: `Chờ duyệt (${meta.pendingReviewsCount})`,
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => actions.setReviewFilter(item.id)}
                  className={clsx(
                    "rounded-[20px] border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                    state.reviewFilter === item.id
                      ? "border-brand-400 bg-brand-400 text-white"
                      : "border-brand-100 bg-bg-page text-text-muted hover:border-brand-200"
                  )}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {meta.filteredReviews.length === 0 ? (
            <div className="rounded-[8px] border border-dashed border-brand-100 bg-bg-muted px-4 py-10 text-center text-xs text-text-muted">
              Chưa có đánh giá nào trong mục này.
            </div>
          ) : (
            <div className="divide-y divide-brand-100/60 rounded-[8px] border border-brand-100">
              {meta.filteredReviews.map((rev) => {
                const isBusy = state.busyReviewId === rev.id;
                return (
                  <div key={rev.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-text-default">{rev.authorName}</span>
                        <Badge variant={rev.approved ? "success" : "warning"}>
                          {rev.approved ? "Đã duyệt" : "Chờ duyệt"}
                        </Badge>
                        <span className="text-xs font-semibold text-amber-700">{rev.rating}/5 ★</span>
                        <span className="text-xs text-text-muted">{formatDateVi(rev.createdAt)}</span>
                      </div>
                      {rev.title && <p className="text-sm font-medium text-brand-400">{rev.title}</p>}
                      {rev.body && <p className="text-xs leading-relaxed text-text-muted">{rev.body}</p>}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {rev.approved ? (
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          loading={isBusy}
                          onClick={() => actions.handleModerateReview(rev.id, false)}>
                          Ẩn đánh giá
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="primary"
                          size="xs"
                          loading={isBusy}
                          leftIcon={<IconCheck size={13} stroke={1.75} />}
                          onClick={() => actions.handleModerateReview(rev.id, true)}>
                          Duyệt
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        disabled={isBusy}
                        onClick={() => actions.handleDeleteReview(rev.id)}>
                        Xóa
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
