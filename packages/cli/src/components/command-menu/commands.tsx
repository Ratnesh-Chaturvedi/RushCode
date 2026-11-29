import { chatStreamEventSchema, SUPPORTED_CHAT_MODELS } from "@rushcode/shared";
import {
  AgentsDialogContent,
  ModelsDialogContent,
  SessionDailogContent,
  ThemeDialogContent,
} from "../dialogs";
import type { Command } from "./types";
import { performLogin } from "../../lib/oauth";
import { clearAuth } from "../../lib/auth";
import { openBillingPortal, openUpgradeCheckout } from "../../lib/upgrade";



export const COMMANDS: Command[] = [
  {
    name: "new",
    description: "Start a new conversation",
    value: "/new",
    action: (ctx) => {
      ctx.navigate("/");
    },
  },
  {
    name: "login",
    description: "Sign In with our browser",
    value: "/login",
    action: async (ctx) => {
      ctx.toast.show({ message: "Opening browser to login..." });
      try {
        await performLogin();
        ctx.toast.show({variant:"success",message:"Signed In"})
      } catch (error) {
        const msg=error instanceof Error ?error.message:"Sign in failed or time out"
        ctx.toast.show({variant:"error",message:msg})
      }
    },
  },
  {
    name: "logout",
    description: "Sign Out with our browser",
    value: "/logout",
    action: (ctx) => {
      clearAuth()
      ctx.toast.show({ variant: "success", message: "Signed out" });
    },
  },
  {
    name: "upgrade",
    description: "Buy more credit",
    value: "/upgrade",
    action: async(ctx) => {
      ctx.toast.show({ message: "Opening credits checkout..." });

      try {
        await openUpgradeCheckout();
        ctx.toast.show({
          variant:"success",
          message:"Checkout opened in browser"
        })
      } catch (error) {
        const message=error instanceof Error?error.message:"Failed to open checkout"
        ctx.toast.show({
          variant:"error",
          message
        })
      }
    },
  },
  {
    name: "usage",
    description: "Open billing portal in our browser",
    value: "/usage",
    action: async (ctx) => {
      ctx.toast.show({ message: "Opening billing Portal..." });

      try {
        await openBillingPortal()
        ctx.toast.show({
          variant:"success",
          message:"Billing portal opened in browser"
        })
      } catch (error) {
        const message=error instanceof Error?error.message:"Failed to open billing portal"
        ctx.toast.show({
          variant:"error",
          message
        })
      }
    },
  },
  {
    name: "themes",
    description: "Change color theme",
    value: "/themes",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select Theme",
        children: <ThemeDialogContent />,
      });
    },
  },
  {
    name: "sessions",
    description: "Browse past session",
    value: "/sessions",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Sessions",
        children: <SessionDailogContent />,
      });
    },
  },
  {
    name: "models",
    description: "Select AI model for generation",
    value: "/models",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select Model",
        children: (
          <ModelsDialogContent
            models={SUPPORTED_CHAT_MODELS.map((m)=>m.id)}
            onSelectMode={ctx.setModel}
          />
        ),
      });
    },
  },
  {
    name: "agents",
    description: "Switch Agents",
    value: "/agents",
    action: (ctx) => {
      ctx.dialog.open({
        title: "Select Agent",
        children: (
          <AgentsDialogContent
            currentMode={ctx.mode}
            onSelectMode={ctx.setMode}
          />
        ),
      });
    },
  },
  {
    name: "exit",
    description: "Quit the application",
    value: "/exit",
    action: (ctx) => {
      ctx.exit();
    },
  },
];
