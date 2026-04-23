"use client"

import Link from "next/link"
import { Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <Link href="/" className="flex items-center gap-2 mb-8 group">
        <Shield className="h-8 w-8 text-blue-500 group-hover:text-blue-400 transition-colors" />
        <span className="text-2xl font-bold tracking-tight text-white">Aegis</span>
      </Link>
      
      <Card className="w-full max-w-md bg-zinc-950 border-white/10">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-white">Create an account</CardTitle>
          <CardDescription className="text-zinc-400">
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-zinc-300">Full Name</Label>
            <Input id="name" placeholder="John Doe" className="bg-white/5 border-white/10 text-white" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-zinc-300">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" className="bg-white/5 border-white/10 text-white" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-zinc-300">Password</Label>
            <Input id="password" type="password" className="bg-white/5 border-white/10 text-white" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Link href="/dashboard" className="w-full">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Sign Up
              </Button>
          </Link>
          <div className="text-sm text-center text-zinc-400">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-500 hover:text-blue-400 font-medium">
              Sign in
            </Link>
          </div>
        </CardFooter>
      </Card>
      <div className="mt-8 text-center text-sm text-zinc-500 max-w-xs">
          By clicking continue, you agree to our Terms of Service and Privacy Policy.
      </div>
    </div>
  )
}
