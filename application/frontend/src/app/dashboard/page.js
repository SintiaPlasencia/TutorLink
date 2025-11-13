"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  const [userName] = useState("John"); // Placeholder - will come from auth context later
  const [notificationCount] = useState(2); // Placeholder - will come from backend later

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome back, {userName}! 👋
          </h1>
          <p className="text-lg italic text-muted-foreground">
            What would you like to do today?
          </p>
        </div>

        {/* Action Cards */}
        <div className="mb-8 grid gap-6 md:grid-cols-2">
          {/* Find Tutors Card */}
          <Link href="/home">
            <Card className="h-full cursor-pointer bg-black text-white transition-transform hover:scale-[1.02] hover:shadow-xl">
              <CardContent className="flex min-h-[180px] flex-col items-center justify-center p-8 text-center">
                <div className="mb-4 text-5xl">🔍</div>
                <h2 className="mb-2 text-2xl font-bold">Find Tutors</h2>
                <p className="italic text-gray-300">
                  Browse and search for available tutors
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Create Tutoring Post Card */}
          <Link href="/create-post">
            <Card className="h-full cursor-pointer border-2 transition-transform hover:scale-[1.02] hover:shadow-xl">
              <CardContent className="flex min-h-[180px] flex-col items-center justify-center p-8 text-center">
                <div className="mb-4 text-5xl">📝</div>
                <h2 className="mb-2 text-2xl font-bold text-foreground">
                  Create Tutoring Post
                </h2>
                <p className="italic text-muted-foreground">
                  Post what you need help with
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Account Options Section */}
        <div className="mt-12">
          <h2 className="mb-6 text-xl font-semibold text-foreground">
            Account Options
          </h2>

          <div className="space-y-4">
            {/* Become a Tutor */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-bold">
                      Become a Tutor
                    </CardTitle>
                    <CardDescription className="mt-1 italic">
                      Create your tutor profile and start offering tutoring
                      services
                    </CardDescription>
                  </div>
                  <Link href="/become-tutor">
                    <Button
                      variant="default"
                      size="lg"
                      className="ml-4 bg-black hover:bg-black/90"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              </CardHeader>
            </Card>

            {/* My Tutoring Posts */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-bold">
                      My Tutoring Posts
                    </CardTitle>
                    <CardDescription className="mt-1 italic">
                      View and manage your tutoring requests
                    </CardDescription>
                  </div>
                  <Link href="/my-posts">
                    <Button variant="outline" size="lg" className="ml-4">
                      View Posts
                    </Button>
                  </Link>
                </div>
              </CardHeader>
            </Card>

            {/* My Profile */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-bold">
                      My Profile
                    </CardTitle>
                    <CardDescription className="mt-1 italic">
                      Edit your account information and preferences
                    </CardDescription>
                  </div>
                  <Link href="/profile">
                    <Button variant="outline" size="lg" className="ml-4">
                      Edit Profile
                    </Button>
                  </Link>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
