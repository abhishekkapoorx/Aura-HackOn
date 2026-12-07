"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { signIn, getSession, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";

export default function SellerLogin() {
  const [step, setStep] = useState<"email" | "password">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { status } =  useSession();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/seller/dashboard");
    }
  }, [status, router]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStep("password");
      setError("");
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
      } else {
        // Check if sign in was successful
        const session = await getSession();
        if (session) {
          router.push("/seller/dashboard");
        }
      }
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBackToEmail = () => {
    setStep("email");
    setPassword("");
    setError("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-white">
      <Link href="/" className="mb-8 mt-4">
        <Image
          src="https://images-na.ssl-images-amazon.com/images/G/31/rainier/nav/sc-unified._TTD_.png"
          height={40}
          width={200}
          alt="Amazon.in"
          className="h-8"
        />
      </Link>

      {/* Login Card */}
      <div className="bg-white rounded-md border w-[350px] px-8 py-8">
        <h1 className="text-2xl font-normal mb-6 text-[#111]">Sign-In</h1>

        {error && (
          <Alert className="mb-4 border-red-200 bg-red-50">
            <AlertDescription className="text-red-600 text-sm">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {step === "email" ? (
          <form onSubmit={handleEmailSubmit}>
            <div className="mb-4">
              <Label htmlFor="email" className="text-sm font-bold text-[#111]">
                Email or mobile phone number
              </Label>
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-400 rounded-sm px-3 py-2 mt-1 text-[#111] focus:outline-none focus:ring-2 focus:ring-[#ffd814]"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-[#111] rounded-full py-1 mt-2 mb-2 text-sm transition"
            >
              Continue
            </Button>

            <p className="text-xs text-[#555] my-2">
              By continuing, you agree to Amazon&apos;s{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Conditions of Use
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Privacy Notice
              </a>
              .
            </p>
          </form>
        ) : (
          <form onSubmit={handlePasswordSubmit}>
            <div className="mb-2">
              <Label className="text-sm text-[#111]">{email}</Label>
              <button
                type="button"
                onClick={handleBackToEmail}
                className="text-blue-600 text-sm hover:underline ml-2"
              >
                Change
              </button>
            </div>

            <div className="mb-4">
              <Label
                htmlFor="password"
                className="text-sm font-bold text-[#111]"
              >
                Password
              </Label>
              <Input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-400 rounded-sm px-3 py-2 mt-1 text-[#111] focus:outline-none focus:ring-2 focus:ring-[#ffd814]"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-[#111] rounded-full py-1 mt-2 mb-2 text-sm transition disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign-In"
              )}
            </Button>

            <div className="text-xs text-[#555] mt-4">
              <p className="mb-2">Demo Accounts:</p>
              <p>Email: artisan@guild.com | Password: password123</p>
              <p>Email: tech@deals.com | Password: password123</p>
            </div>
          </form>
        )}

        <div className="flex items-center mt-2">
          <svg
            className="h-4 w-4 text-blue-600 mr-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              d="M8 10h.01M12 14v-4M12 18h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <a href="#" className="text-blue-600 text-sm hover:underline">
            Need help?
          </a>
        </div>
      </div>

      <div className="w-[350px] flex flex-col items-center">
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="mx-3 text-xs text-gray-400">New to Amazon?</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <Link
          href="https://sellercentral.amazon.in/ap/register"
          className="w-full block bg-transparent hover:bg-gray-200 border border-gray-400 rounded-full py-1 text-sm text-[#111] text-center font-normal transition"
        >
          Create your Amazon account
        </Link>
      </div>

      <footer className="flex flex-col items-center mt-8 text-xs text-gray-500">
        <div>© 1996-2025, Amazon.com, Inc. or its affiliates</div>
      </footer>
    </div>
  );
}
