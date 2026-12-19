"use client";

import { startTransition, useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/field";
import { prepareSignIn, type AuthActionState } from "@/server/actions/auth";
import { signInSchema, type SignInInput } from "@/lib/validations/auth";

const initialState: AuthActionState = {
  status: "idle",
  message: "",
};

export function SignInForm() {
  const [state, formAction, pending] = useActionState(prepareSignIn, initialState);
  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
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
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
        <FieldError message={form.formState.errors.email?.message} />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          {...form.register("password")}
        />
        <FieldError message={form.formState.errors.password?.message} />
      </div>
      {state.message ? (
        <p className="rounded-md bg-soft px-3 py-2 text-sm text-forest" role="status">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" variant="accent" className="w-full" icon="login" disabled={pending}>
        {pending ? "Checking..." : "Sign In"}
      </Button>
    </form>
  );
}
