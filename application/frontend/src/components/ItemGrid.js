"use client";

import { useState } from "react";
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

export function ItemGrid({ items }) {
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleContactClick = (e, tutor) => {
    e.stopPropagation(); // Prevent card click from firing
    setSelectedTutor(tutor);
    setIsModalOpen(true);
  };

  const handleCardClick = (postId) => {
    // Open tutor profile in a new tab
    window.open(`/tutor/${postId}`, "_blank");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTutor(null);
  };
  if (items.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-muted-foreground">
            No tutors found
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try adjusting your search criteria
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card
            key={item.post_id}
            className="transition-shadow hover:shadow-lg flex flex-col cursor-pointer"
            onClick={() => handleCardClick(item.post_id)}
          >
            <CardHeader>
              <div className="mb-4 flex items-start gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-muted">
                  {item.profile_image_data ? (
                    <Image
                      src={item.profile_image_data}
                      alt={`${item.name_first} ${item.name_last}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-muted-foreground">
                      {item.name_first?.[0]}
                      {item.name_last?.[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base">
                    {item.name_first} {item.name_last}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.year} • {item.major}
                  </p>
                </div>
              </div>
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground uppercase">
                  {item.department}
                </span>
                <span className="text-lg font-bold text-primary">
                  ${item.hourly_rate}/hr
                </span>
              </div>
              <CardTitle className="text-lg">
                {item.course_code}: {item.course_name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <CardDescription className="leading-relaxed mb-3 flex-1">
                {item.bio_intro}
              </CardDescription>
              {item.availability_text && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold">Available:</span>{" "}
                    {item.availability_text}
                  </p>
                </div>
              )}
              <div className="mt-4 pt-4 border-t border-border">
                <Button
                  className="w-full"
                  onClick={(e) => handleContactClick(e, item)}
                >
                  Contact Me
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedTutor && (
        <ContactModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          tutor={selectedTutor}
        />
      )}
    </>
  );
}
