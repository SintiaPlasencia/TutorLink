"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [myPosts, setMyPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [postsError, setPostsError] = useState(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [loading, isAuthenticated, router]);

  // Fetch user's tutor posts
  useEffect(() => {
    async function fetchMyPosts() {
      if (!user?.user_id) return;

      try {
        const response = await fetch(
          `${API_URL}/api/tutor-posts/my-posts?user_id=${user.user_id}`
        );
        if (response.ok) {
          const data = await response.json();
          setMyPosts(data);
        } else {
          throw new Error("Failed to fetch posts");
        }
      } catch (err) {
        console.error("Failed to fetch my posts:", err);
        setPostsError(err.message);
      } finally {
        setPostsLoading(false);
      }
    }

    if (user?.user_id) {
      fetchMyPosts();
    }
  }, [user?.user_id]);

  // Mock data for incoming tutor requests - will come from backend later
  const [messages] = useState([
    {
      id: 1,
      studentName: "Sarah Chen",
      course: "CSC 648 - Software Engineering",
      topic: "Help with Database Design",
      message:
        "Hi! I need help understanding relational database design and normalization for our project.",
      timestamp: "2 hours ago",
      isNew: true,
    },
    {
      id: 2,
      studentName: "Marcus Johnson",
      course: "MATH 226 - Calculus II",
      topic: "Integration Techniques",
      message:
        "Looking for help with integration by parts and trigonometric substitution.",
      timestamp: "5 hours ago",
      isNew: true,
    },
    {
      id: 3,
      studentName: "Emily Rodriguez",
      course: "CSC 413 - Software Development",
      topic: "React Hooks Question",
      message:
        "Can you help me understand useEffect and custom hooks? I'm struggling with my project.",
      timestamp: "1 day ago",
      isNew: false,
    },
  ]);

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-2xl font-semibold text-foreground">
            Welcome back, {user?.name_first || "User"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">{user?.email}</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-10 flex flex-wrap gap-3">
          <Link href="/home">
            <Button
              variant="default"
              size="lg"
              className="bg-black hover:bg-black/90"
            >
              Find Tutors
            </Button>
          </Link>
          <Link href="/create-post">
            <Button variant="outline" size="lg">
              Create Post
            </Button>
          </Link>
        </div>

        {/* My Courses Section */}
        <div className="mb-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">
              My Tutor Posts
            </h2>
            <Link href="/create-post">
              <Button variant="outline" size="sm">
                + New Post
              </Button>
            </Link>
          </div>

          {postsLoading ? (
            <Card>
              <CardContent className="flex min-h-[150px] items-center justify-center p-8">
                <div className="text-muted-foreground">
                  Loading your posts...
                </div>
              </CardContent>
            </Card>
          ) : postsError ? (
            <Card>
              <CardContent className="flex min-h-[150px] items-center justify-center p-8">
                <div className="text-red-500">
                  Error loading posts: {postsError}
                </div>
              </CardContent>
            </Card>
          ) : myPosts.length === 0 ? (
            <Card>
              <CardContent className="flex min-h-[150px] flex-col items-center justify-center p-8 text-center">
                <div className="mb-3 text-4xl opacity-40">📚</div>
                <p className="text-muted-foreground mb-4">
                  You haven't created any tutor posts yet
                </p>
                <Link href="/create-post">
                  <Button>Create Your First Post</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {myPosts.map((post) => (
                <Card
                  key={post.post_id}
                  className={`relative overflow-hidden ${
                    post.is_live
                      ? "border-green-200"
                      : "border-amber-200 bg-amber-50/30"
                  }`}
                >
                  {/* Status Badge */}
                  <div
                    className={`absolute right-3 top-3 rounded-full px-2 py-1 text-xs font-medium ${
                      post.is_live
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {post.is_live ? "✓ Approved" : "⏳ Pending"}
                  </div>

                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold pr-20">
                      {post.course_code}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {post.course_name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {post.bio_intro}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      {post.hourly_rate && (
                        <span className="bg-muted px-2 py-1 rounded">
                          ${post.hourly_rate}/hr
                        </span>
                      )}
                      {post.gpa && (
                        <span className="bg-muted px-2 py-1 rounded">
                          GPA: {post.gpa}
                        </span>
                      )}
                      {post.year && (
                        <span className="bg-muted px-2 py-1 rounded">
                          {post.year}
                        </span>
                      )}
                    </div>
                    {!post.is_live && (
                      <p className="mt-3 text-xs text-amber-600">
                        Your post is being reviewed by an admin
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Messages Section */}
        <div className="mb-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Messages</h2>
            {messages.filter((m) => m.isNew).length > 0 && (
              <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-medium text-white">
                {messages.filter((m) => m.isNew).length} new
              </span>
            )}
          </div>

          <div className="space-y-3">
            {messages.length === 0 ? (
              <Card>
                <CardContent className="flex min-h-[200px] flex-col items-center justify-center p-8 text-center">
                  <div className="mb-3 text-4xl opacity-40">📭</div>
                  <p className="text-muted-foreground">No messages yet</p>
                </CardContent>
              </Card>
            ) : (
              messages.map((message) => (
                <Card
                  key={message.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    message.isNew ? "border-l-4 border-l-black" : ""
                  }`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-base font-semibold">
                            {message.studentName}
                          </CardTitle>
                        </div>
                        <CardDescription className="mt-1 text-sm">
                          {message.course}
                        </CardDescription>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {message.timestamp}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="mb-2 font-medium text-foreground">
                      {message.topic}
                    </h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      {message.message}
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-black hover:bg-black/90">
                        Reply
                      </Button>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
