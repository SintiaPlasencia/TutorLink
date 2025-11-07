import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ItemGrid({ items }) {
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
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Card key={item.post_id} className="transition-shadow hover:shadow-lg">
          <CardHeader>
            <div className="mb-4 flex items-start gap-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-gray-300"></div>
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
          <CardContent>
            <CardDescription className="leading-relaxed mb-3">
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
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
