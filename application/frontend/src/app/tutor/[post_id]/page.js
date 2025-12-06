"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ContactModal from "@/components/ContactModal";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function TutorProfilePage() {
  const params = useParams();
  const router = useRouter();
  const postId = params.post_id;
  const [tutorPost, setTutorPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (postId) {
      fetchTutorPost();
    }
  }, [postId]);

  const fetchTutorPost = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/tutor-posts/${postId}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Tutor post not found");
        }
        throw new Error("Failed to fetch tutor post");
      }

      const data = await response.json();
      setTutorPost(data);
    } catch (err) {
      console.error("Error fetching tutor post:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleContactClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex min-h-[400px] items-center justify-center">
            <p className="text-muted-foreground">Loading tutor profile...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !tutorPost) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex min-h-[400px] flex-col items-center justify-center">
            <p className="text-lg font-medium text-red-500 mb-2">
              {error || "Tutor post not found"}
            </p>
            <Link href="/home">
              <Button variant="outline">Back to Search</Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/home"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Search
          </Link>
        </div>

        {/* Tutor Profile Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              {/* Profile Image */}
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full bg-gray-300">
                {tutorPost.profile_image_data || tutorPost.profile_image_url ? (
                  <Image
                    src={tutorPost.profile_image_data || tutorPost.profile_image_url}
                    alt={`${tutorPost.name_first} ${tutorPost.name_last}`}
                    fill
                    className="object-cover"
                    unoptimized={!!tutorPost.profile_image_data}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-2xl font-semibold text-muted-foreground">
                    {tutorPost.name_first?.[0]}
                    {tutorPost.name_last?.[0]}
                  </div>
                )}
              </div>

              {/* Tutor Info */}
              <div className="flex-1">
                <CardTitle className="text-3xl mb-2">
                  {tutorPost.name_first} {tutorPost.name_last}
                </CardTitle>
                <CardDescription className="text-base mb-3">
                  {tutorPost.year && tutorPost.major
                    ? `${tutorPost.year} • ${tutorPost.major}`
                    : tutorPost.year || tutorPost.major || ""}
                </CardDescription>
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="inline-flex items-center rounded-md bg-muted px-3 py-1 text-sm font-medium text-muted-foreground uppercase">
                    {tutorPost.department}
                  </span>
                  {tutorPost.gpa && (
                    <span className="text-sm text-muted-foreground">
                      GPA: {tutorPost.gpa}
                    </span>
                  )}
                </div>
              </div>

              {/* Hourly Rate */}
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">
                  ${tutorPost.hourly_rate || "N/A"}
                </div>
                <div className="text-sm text-muted-foreground">per hour</div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Course Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-2xl">
              {tutorPost.course_code}: {tutorPost.course_name}
            </CardTitle>
            <CardDescription>{tutorPost.department} Department</CardDescription>
          </CardHeader>
        </Card>

        {/* Bio Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed whitespace-pre-wrap">
              {tutorPost.bio_intro || "No bio available."}
            </p>
          </CardContent>
        </Card>

        {/* Availability Section */}
        {tutorPost.availability_text && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                {tutorPost.availability_text}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Contact Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={handleContactClick}
            className="w-full sm:w-auto min-w-[200px]"
          >
            Contact Me
          </Button>
        </div>

        {/* Contact Modal */}
        {tutorPost && (
          <ContactModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            tutor={tutorPost}
          />
        )}
      </div>
    </main>
  );
}
