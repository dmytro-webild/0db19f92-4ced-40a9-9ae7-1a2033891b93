"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroCarouselLogo from "@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardSixteen from "@/components/sections/feature/FeatureCardSixteen";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import TeamCardTwo from "@/components/sections/team/TeamCardTwo";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="largeSmallSizeMediumTitles"
      background="grid"
      cardStyle="gradient-bordered"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="FBLA Chapter"
          navItems={[
            { name: "About", id: "about" },
            { name: "What We Offer", id: "features" },
            { name: "Leadership", id: "team" },
            { name: "Join Us", id: "contact" },
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="FBLA"
          description="Join Future Business Leaders of America and develop skills in leadership, entrepreneurship, and business excellence"
          buttons={[
            { text: "Join Our Chapter", href: "contact" },
            { text: "Learn More", href: "about" },
          ]}
          slides={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-people-office_23-2149173766.jpg",              imageAlt: "FBLA members collaborating on business project"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/group-seminar-white-satisfied-paper_1262-2295.jpg",              imageAlt: "Student presenting business ideas to audience"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/people-taking-part-business-event_23-2149333659.jpg",              imageAlt: "FBLA members celebrating achievement"},
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="Who We Are"
          title="Building Tomorrow's Business Leaders Today"
          useInvertedBackground={false}
          buttons={[
            { text: "Explore Our Mission", href: "features" },
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSixteen
          tag="What We Offer"
          title="Competitive Advantages"
          description="Discover how FBLA develops essential skills and opens doors to future success"
          negativeCard={{
            items: [
              "Limited business exposure",              "No leadership development",              "Missed networking opportunities",              "Lack of real-world experience"],
          }}
          positiveCard={{
            items: [
              "Hands-on business competitions",              "Mentorship from industry professionals",              "Regional and state conferences",              "Practical entrepreneurship skills"],
          }}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          tag="Chapter Statistics"
          title="Our Impact and Growth"
          description="Measuring success through student development and achievement"
          metrics={[
            {
              id: "1",              value: "85+",              title: "Active Members",              description: "Students committed to business excellence",              imageSrc: "http://img.b2bpic.net/free-photo/people-smiling-photo_1139-458.jpg",              imageAlt: "Active FBLA chapter members"},
            {
              id: "2",              value: "12",              title: "Projects Completed",              description: "Real-world business challenges tackled",              imageSrc: "http://img.b2bpic.net/free-photo/two-businesswoman-looking-businessman-giving-presentation_23-2147923437.jpg",              imageAlt: "FBLA member project presentation"},
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          tag="Leadership"
          title="Meet Our Chapter Officers"
          description="Passionate leaders guiding our chapter to success"
          members={[
            {
              id: "1",              name: "Alex Johnson",              role: "Chapter President",              description: "Dedicated to fostering business excellence and member growth",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",              imageAlt: "Alex Johnson, Chapter President"},
            {
              id: "2",              name: "Morgan Chen",              role: "Vice President",              description: "Leading events and community engagement initiatives",              imageSrc: "http://img.b2bpic.net/free-photo/indoor-portrait-glad-african-student-blue-shirt-standing-with-arms-crossed-while-his-university-friends-talking-beside-him-blissful-black-guy-spending-time-office-with-colleagues_197531-3858.jpg",              imageAlt: "Morgan Chen, Vice President"},
            {
              id: "3",              name: "Jordan Williams",              role: "Treasurer",              description: "Managing resources for maximum chapter impact",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-teenage-girl-sitting-cafe_1262-3048.jpg",              imageAlt: "Jordan Williams, Treasurer"},
            {
              id: "4",              name: "Casey Martinez",              role: "Secretary",              description: "Keeping our team organized and connected",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5399.jpg",              imageAlt: "Casey Martinez, Secretary"},
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          tag="Member Stories"
          title="What Our Members Say"
          description="Hear from students whose lives have been transformed by FBLA"
          testimonials={[
            {
              id: "1",              name: "Sarah Kim",              role: "Senior, Marketing Lead",              company: "FBLA Competition Winner",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12693.jpg",              imageAlt: "Sarah Kim testimonial"},
            {
              id: "2",              name: "Michael Rodriguez",              role: "Junior, Event Coordinator",              company: "State Conference Attendee",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-posing-outdoor-with-copy-space_23-2148704453.jpg",              imageAlt: "Michael Rodriguez testimonial"},
            {
              id: "3",              name: "Emma Thompson",              role: "Sophomore, New Member",              company: "Growing Leader",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-woman-with-coffee-cup_23-2149442257.jpg",              imageAlt: "Emma Thompson testimonial"},
            {
              id: "4",              name: "David Patel",              role: "Senior, Entrepreneur Track",              company: "Future Founder",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/dreamy-cute-smiling-woman-glasses-exhange-student-walking-along-campus-holding-totebag-looking-camera-carefree-joyful-concept-youth-modern-generation-career_197531-30538.jpg",              imageAlt: "David Patel testimonial"},
            {
              id: "5",              name: "Jessica Lee",              role: "Junior, Finance Officer",              company: "Scholarship Recipient",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-african-american-woman-with-dreads-jacket-posed-near-railings-against-modern-multistory-building_627829-2082.jpg",              imageAlt: "Jessica Lee testimonial"},
            {
              id: "6",              name: "Christopher Brown",              role: "Senior, Leadership Track",              company: "Aspiring CEO",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-spectacular-woman-laughing-front_197531-19644.jpg",              imageAlt: "Christopher Brown testimonial"},
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Join FBLA Today"
          description="Ready to develop your business skills and connect with future leaders? Fill out the form below and join our thriving chapter. We meet every Thursday at 3:30 PM in the business lab."
          inputs={[
            { name: "fullName", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us what interests you about FBLA...",            rows: 4,
            required: true,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/corporate-workers-brainstorming-together_23-2148804532.jpg"
          imageAlt="FBLA members working together"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Join Our Chapter"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="FBLA Chapter"
          leftLink={{ text: "Contact Us", href: "contact" }}
          rightLink={{ text: "Learn More", href: "about" }}
        />
      </div>
    </ThemeProvider>
  );
}
