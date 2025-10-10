"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function LoginPage() {
  const { user, signUp, login, } = useAuth()
  const router = useRouter()
  const [name,setName]=useState("");
  const [age,setAge]=useState(0)
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    if (user) router.replace("/")
  }, [user, router])

  const onSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    login(email, password,)
    router.replace("/")
  }

  const onSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    signUp(name,age, email, password)
    router.replace("/")
  }

  const onAdminLogin = () => {
    login(name || "Admin", email || "admin@example.com", "admin")
    router.replace("/admin")
  }

  return (
    <div className="min-h-screen">
      <div className="absolute inset-0 -z-10 h-full">
          <Image
            src={"/images/library-bg.jpg"}
            alt="Library background"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* subtle overlay using semantic token */}
          <div className="absolute inset-0 bg-background/50" />
        </div>
      <Navbar />

        <main className="container mx-auto px-4 py-12">
          <div className="flex min-h-[70vh] items-start justify-center md:items-center ">
            <div className="max-w-md w-full">
              <Card>
                <CardHeader className="flex flex-col justify-center items-center">
                  <CardTitle>Welcome to LibraryHub</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="signin" className="w-full">
                    <TabsList className="grid grid-cols-2">
                      <TabsTrigger value="signin">Sign In</TabsTrigger>
                      <TabsTrigger value="signup">Sign Up</TabsTrigger>
                    </TabsList>

                    <TabsContent value="signin" className="mt-4">
                      <form onSubmit={onSignIn} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="signin-email">Email</Label>
                          <Input
                            id="signin-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="jane@example.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signin-name">Password</Label>
                          <Input
                            id="signin-name"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Jane Doe"
                          />
                        </div>
                        
                        <Button type="submit" className="w-full">
                          Sign In
                        </Button>
                      </form>
                    </TabsContent>

                    <TabsContent value="signup" className="mt-4">
                      <form onSubmit={onSignUp} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="signup-name">Name</Label>
                          <Input
                            id="signup-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Jane Doe"
                            required
                          />
                        </div>
                         <div className="space-y-2">
                          <Label htmlFor="signup-name">Age</Label>
                          <Input
                            id="signup-name"
                            type="number"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="18"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signup-email">Email</Label>
                          <Input
                            id="signup-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="jane@example.com"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signin-name">Password</Label>
                          <Input
                            id="signin-name"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Jane Doe"
                            required
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          Create Account
                        </Button>
                      </form>
                    </TabsContent>
                  </Tabs>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">Admin access for managing books</div>
                  <Button variant="outline" size="sm" onClick={onAdminLogin}>
                    Login as Admin
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </main>
    </div>
  )
}
