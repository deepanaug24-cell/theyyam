import Container from "@/components/Container";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Download } from "lucide-react";
import { performance } from "@/data/events";

export async function getStaticPaths() {
  const paths = performance.map((event) => ({
    params: { slug: event.title.toLowerCase().replace(/\s+/g, "-") },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const event = performance.find(
    (e) => e.title.toLowerCase().replace(/\s+/g, "-") === params.slug
  );
  return { props: { event } };
}

export default function EventDetail({ event }: { event: typeof performance[0] }) {
  if (!event) {
    return (
      <Container>
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-white">Event not found</p>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-20">
        <Link href="/#performance">
          <Button
            variant="ghost"
            className="mb-8 text-white bg-primary hover:text-white hover:bg-primary/50"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Performance
          </Button>
        </Link>


        {/* Poster Image - Full Width */}
        <div className="pointer-events-none absolute -inset-px opacity-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent transition-opacity duration-300 group-hover:opacity-100" />
         {event.image && (
            <div className="relative mx-auto h-[500px] w-full max-w-3xl overflow-hidden rounded-md">
            <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
            />
            </div>
            )}
        {event.video && (
            <div className="relative mx-auto h-[500px] w-full max-w-3xl overflow-hidden rounded-md">
                <iframe
                    src={event.video}
                        className="w-full h-full"
                        allow="autoplay"
                />
                </div>
            )}
        </div>

        {/* Download Button - Below Poster */}
        <div className="mt-2 text-left">
          <p className="mb-2 text-white text-2xl font-semibold">
            {event.description}
          </p>
        </div>

            
             {event.attire && (
          
          <div>
              <div className="mt-5 text-left">
                <p className="mb-2 text-primary text-2xl font-semibold">​The Attire (Kollam)</p>
              </div>
                <div className="mt-2 text-left">
                <p className="mb-2 text-white text-2xl font-semibold">
                 {event.attire}
                </p>
              </div>
          </div>
            )}

             {event.makeup && (
          
          <div>
              <div className="mt-5 text-left">
                <p className="mb-2 text-primary text-2xl font-semibold">​The Makeup</p>
              </div>
                <div className="mt-2 text-left">
                <p className="mb-2 text-white text-2xl font-semibold">
                 {event.makeup}
                </p>
              </div>
          </div>
            )}
    </Container>
  );
}