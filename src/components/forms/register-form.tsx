"use client";

import { startTransition, useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/field";
import { prepareRegister, type AuthActionState } from "@/server/actions/auth";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

const initialState: AuthActionState = {
  status: "idle",
  message: "",
};

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(
    prepareRegister,
    initialState,
  );
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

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
      <div>
        <Label htmlFor="fullName">Full name</Label>
        <Input id="fullName" autoComplete="name" {...form.register("fullName")} />
        <FieldError message={form.formState.errors.fullName?.message} />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
        <FieldError message={form.formState.errors.email?.message} />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          {...form.register("password")}
        />
        <FieldError message={form.formState.errors.password?.message} />
      </div>
      <div>
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          {...form.register("confirmPassword")}
        />
        <FieldError message={form.formState.errors.confirmPassword?.message} />
      </div>
      {state.message ? (
        <p className="rounded-md bg-soft px-3 py-2 text-sm text-forest" role="status">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" variant="accent" className="w-full" icon="person_add" disabled={pending}>
        {pending ? "Checking..." : "Create account"}
      </Button>
    </form>
  );
}
