"use client";

import * as RadixDialog from "@radix-ui/react-dialog";

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;

export function DialogContent(
  props: RadixDialog.DialogContentProps & { className?: string }
) {
  const { className, children, ...rest } = props;
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 bg-black/60" />
      <RadixDialog.Content
        className={
          "fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-800 bg-slate-950/95 p-4 shadow-xl " +
          (className ?? "")
        }
        {...rest}
      >
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

export function DialogHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-1 border-b border-slate-800 pb-3">
      {children}
    </div>
  );
}

export function DialogTitle(
  props: RadixDialog.DialogTitleProps & { className?: string }
) {
  const { className, ...rest } = props;
  return (
    <RadixDialog.Title
      className={"text-base font-semibold " + (className ?? "")}
      {...rest}
    />
  );
}
