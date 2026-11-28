import type { Testimonial } from "@/types";

/**
 * Genuine client testimonials only.
 *
 * Add a testimonial here once you have the client's written permission to
 * publish it. Set `verified: true` only for genuine, unedited reviews.
 * Unverified entries are never shown on the public website.
 */
export const testimonials: Testimonial[] = [];

export const publicTestimonials = testimonials.filter((t) => t.verified);
