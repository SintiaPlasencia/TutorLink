"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CreateTutorPostPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [formData, setFormData] = useState({
    displayName: "",
    professionalTitle: "",
    bio: "",
    category: "",
    courseName: "",
    yearsOfExperience: "",
    hourlyRate: "",
    education: "",
  });

  // Sample categories - in real app, this would come from backend/DB
  const categories = [
    "CSC - Computer Science",
    "MATH - Mathematics",
    "PHYS - Physics",
    "CHEM - Chemistry",
    "BIOL - Biology",
    "ECON - Economics",
    "ENGR - Engineering",
    "STAT - Statistics",
    "ENGL - English",
    "HIST - History",
    "PSY - Psychology",
    "BUS - Business",
    "ART - Art",
    "MUS - Music",
    "KIN - Kinesiology",
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCategoryChange = (value) => {
    setFormData({
      ...formData,
      category: value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please upload an image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size should be less than 5MB");
        return;
      }

      setProfilePhoto(file);

      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Frontend-only validation
    if (!profilePhoto) {
      setError("Please upload a profile photo");
      setLoading(false);
      return;
    }

    if (
      !formData.displayName ||
      !formData.professionalTitle ||
      !formData.bio ||
      !formData.category ||
      !formData.courseName ||
      !formData.yearsOfExperience ||
      !formData.hourlyRate ||
      !formData.education
    ) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    // Validate hourly rate
    const rate = parseFloat(formData.hourlyRate);
    if (isNaN(rate) || rate <= 0) {
      setError("Please enter a valid hourly rate");
      setLoading(false);
      return;
    }

    // Validate years of experience
    const yoe = parseInt(formData.yearsOfExperience);
    if (isNaN(yoe) || yoe < 0) {
      setError("Please enter valid years of experience");
      setLoading(false);
      return;
    }

    // Validate bio length
    if (formData.bio.length < 50) {
      setError("Bio should be at least 50 characters");
      setLoading(false);
      return;
    }

    // Simulate post creation (no backend yet)
    setTimeout(() => {
      console.log("Tutor post created:", {
        ...formData,
        photoName: profilePhoto.name,
        photoSize: profilePhoto.size,
      });
      setLoading(false);
      // TODO: Add actual post creation logic when backend is ready
      alert(
        "Tutor post created successfully! (Frontend only - no backend connection yet)"
      );
      // Redirect to dashboard
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Create Tutor Post
          </h1>
          <p className="text-muted-foreground">
            Share your expertise and start offering tutoring services
          </p>
        </div>

        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Tutor Profile Information</CardTitle>
            <CardDescription>
              Fill in your details to create your tutor profile
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Profile Photo Upload */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Profile Photo <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-6">
                  {/* Photo Preview */}
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-border bg-muted">
                    {photoPreview ? (
                      <img
                        src={photoPreview}
                        alt="Profile preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <svg
                          className="h-12 w-12"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Upload Button */}
                  <div className="flex-1">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      disabled={loading}
                      className="cursor-pointer"
                    />
                    <p className="mt-1 text-xs text-muted-foreground">
                      Upload a professional photo (max 5MB)
                    </p>
                  </div>
                </div>
              </div>

              {/* Display Name */}
              <div className="space-y-2">
                <label htmlFor="displayName" className="text-sm font-medium">
                  Display Name <span className="text-red-500">*</span>
                </label>
                <Input
                  id="displayName"
                  name="displayName"
                  type="text"
                  placeholder="John Doe"
                  value={formData.displayName}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

              {/* Professional Title */}
              <div className="space-y-2">
                <label
                  htmlFor="professionalTitle"
                  className="text-sm font-medium"
                >
                  Professional Title <span className="text-red-500">*</span>
                </label>
                <Input
                  id="professionalTitle"
                  name="professionalTitle"
                  type="text"
                  placeholder="e.g., Computer Science Tutor, Math Expert"
                  value={formData.professionalTitle}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <label htmlFor="bio" className="text-sm font-medium">
                  Bio <span className="text-red-500">*</span>
                </label>
                <Textarea
                  id="bio"
                  name="bio"
                  placeholder="Tell students about your teaching experience, approach, and what makes you a great tutor... (minimum 50 characters)"
                  value={formData.bio}
                  onChange={handleChange}
                  disabled={loading}
                  rows={6}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  {formData.bio.length} characters (minimum 50 required)
                </p>
              </div>

              {/* Course Category and Name - Side by Side */}
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Course Category Dropdown */}
                <div className="space-y-2">
                  <label htmlFor="category" className="text-sm font-medium">
                    Course Category <span className="text-red-500">*</span>
                  </label>
                  <Select
                    value={formData.category}
                    onValueChange={handleCategoryChange}
                    disabled={loading}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select category (e.g., CSC)" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Select from available course categories
                  </p>
                </div>

                {/* Course Name/Number */}
                <div className="space-y-2">
                  <label htmlFor="courseName" className="text-sm font-medium">
                    Course Name/Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="courseName"
                    name="courseName"
                    type="text"
                    placeholder="e.g., 648, 415, Introduction to..."
                    value={formData.courseName}
                    onChange={handleChange}
                    disabled={loading}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter the specific course you teach
                  </p>
                </div>
              </div>

              {/* Years of Experience and Hourly Rate - Side by Side */}
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Years of Experience */}
                <div className="space-y-2">
                  <label
                    htmlFor="yearsOfExperience"
                    className="text-sm font-medium"
                  >
                    Years of Experience <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="yearsOfExperience"
                    name="yearsOfExperience"
                    type="number"
                    min="0"
                    step="1"
                    placeholder="3"
                    value={formData.yearsOfExperience}
                    onChange={handleChange}
                    disabled={loading}
                    required
                  />
                </div>

                {/* Hourly Rate */}
                <div className="space-y-2">
                  <label htmlFor="hourlyRate" className="text-sm font-medium">
                    Hourly Rate (USD) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      $
                    </span>
                    <Input
                      id="hourlyRate"
                      name="hourlyRate"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="25.00"
                      value={formData.hourlyRate}
                      onChange={handleChange}
                      disabled={loading}
                      className="pl-7"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-2">
                <label htmlFor="education" className="text-sm font-medium">
                  Education <span className="text-red-500">*</span>
                </label>
                <Input
                  id="education"
                  name="education"
                  type="text"
                  placeholder="e.g., Bachelor's in Computer Science - SFSU"
                  value={formData.education}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </div>

              {/* Form Actions */}
              <div className="flex gap-4 border-t pt-6">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => router.push("/dashboard")}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? "Creating Post..." : "Create Tutor Post"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
