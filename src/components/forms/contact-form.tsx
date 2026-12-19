"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Textarea } from "@/components/ui/field";
import {
  submitContactMessage,
  type ContactActionState,
} from "@/server/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";

const initialState: ContactActionState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const startedAtInputRef = useRef<HTMLInputElement>(null);
  const [state, formAction, pending] = useActionState(
    submitContactMessage,
    initialState,
  );
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      company: "",
      startedAt: 1,
    },
  });

  useEffect(() => {
    const now = Date.now();
    if (startedAtInputRef.current) {
      startedAtInputRef.current.value = String(now);
    }
    form.setValue("startedAt", now);
  }, [form]);

  useEffect(() => {
    if (state.status === "success") {
      const now = Date.now();
      if (startedAtInputRef.current) {
        startedAtInputRef.current.value = String(now);
      }
      form.reset({
        name: "",
        email: "",
        subject: "",
        message: "",
        company: "",
        startedAt: now,
      });
    }
  }, [form, state.status]);

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault();
        const formElement = event.currentTarget;
        const valid = await form.trigger();
        if (!valid) {
          return;
        }
        startTransition(() => {
          formAction(new FormData(formElement));
        });
      }}
    >
      <input ref={startedAtInputRef} type="hidden" name="startedAt" defaultValue={1} />
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <input id="company" tabIndex={-1} autoComplete="off" {...form.register("company")} />
      </div>

      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" autoComplete="name" {...form.register("name")} />
        <FieldError message={form.formState.errors.name?.message} />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
        <FieldError message={form.formState.errors.email?.message} />
      </div>
      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" {...form.register("subject")} />
        <FieldError message={form.formState.errors.subject?.message} />
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" {...form.register("message")} />
        <FieldError message={form.formState.errors.message?.message} />
      </div>

      {state.message ? (
        <p
          className={
            state.status === "success"
              ? "rounded-md bg-soft px-3 py-2 text-sm text-forest"
              : "rounded-md bg-red-50 px-3 py-2 text-sm text-red-700"
          }
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      <Button type="submit" variant="accent" icon="send" disabled={pending}>
        {pending ? "Sending..." : "Submit"}
      </Button>
    </form>
  );
}
