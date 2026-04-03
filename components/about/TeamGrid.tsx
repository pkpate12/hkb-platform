"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import TeamCard from "@/components/ui/TeamCard";
import TeamModal, { type TeamMember } from "@/components/ui/TeamModal";

const TEAM: TeamMember[] = [
  {
    name: "Hari Bhagat",
    role: "Founder, Chairman & CEO",
    src: "/team/Hari-Bhagat.png",
    alt: "Hari Bhagat",
    bio: "Hari is a self-made, forward-thinking businessman who is always thinking about ways to grow his business while positively influencing local communities. As the president and CEO of HKB Investment Group, Hari leads his team towards business developments that will positively impact the Atlanta metropolitan area. Hari’s professional journey started in India where he became experienced in medical equipment retail. In the United States, he capitalized on his entrepreneurial skills and built a thriving business in the gaming industry. His investments are now centered in the hospitality and medical fields. As a leader, Hari values robust work ethics and strong work-life balance culture. Central to his vision of HKB’s corporate culture is the idea that “everyone grows together:” business, employees, and the community. Hari is an expert in strategic capital investment. His mission is to build a legacy that will inspire future generations to believe in their dreams and in the power of hard work.​",
  },
  {
    name: "Prem Patel",
    role: "Chief Operating Officer",
    src: "/team/Prem-Patel.png",
    alt: "Prem Patel",
    bio: "Prem started his career in the hospitality industry when he was 11 years old. Due to his experience in the field, Prem is well versed in every operational role in the hospitality industry. Having the exposure of working as a front desk agent, as well as in housekeeping, and hotel management, Prem is an expert in providing high-quality services and guaranteeing customer satisfaction. With his extensive experience and educational background in business administration, Prem’s career progressed towards the strategic management of properties and investments. In the past 10 years, Prem has successfully managed over 2000 rooms across multiple brands in Hospitality Industry. He is passionate about business strategy, exceptional customer service, urban development, and aviation (he is a Certified Flight Instructor).​",
  },
  {
    name: "Arlene Conroy",
    role: "Chief of Staff",
    src: "/team/Arlene-Conroy.jpg",
    alt: "Arlene Conroy",
    bio: "Arlene Conroy joined HKB Hotel Group in October of 2022 as the General Manager at Hyatt Place Greenville Haywood. She recently was promoted to the Chief of Staff for the company in June of 2024. Her job responsibilities with the company include reviewing daily revenue and payment data for the hotels, analyzing payroll, coaching/development General Managers and other duties related to the daily operations of our hotels. She graduated from the University of South Florida in 2009 with a major in Biomedical Sciences. While finishing up her last semester in college she started working night audit and her passion for hospitality started from there.",
  },
  {
    name: "Jaynil Patel",
    role: "Corporate Controller",
    src: "/team/Jaynil-Patel.jpg",
    alt: "Jaynil Patel",
    bio: "Jaynil started his journey with HKB Group in 2017. Jaynil’s dedication and his exceptional ability to adapt to a fast-paced work environment were rewarded through an accelerated career path. His career quickly progressed toward positions of leadership that leveraged Jaynils experience and knowledge in financial matters. Jaynil graduated from Georgia State University with a double major in Accounting and Finance. As a Corporate Controller, Jaynil leads accounting for HKB and assist in Risk Analysis, Insurance and Aquations. ​",
  },
  {
    name: "Joe Hoffman",
    role: "Outside Legal Counsel",
    src: null, // standardized
    alt: "Joe Hoffman",
    bio: "Joe focuses his practice on corporate counsel and governance, all things commercial real estate, and business disputes and litigation. He advises HKB Hotel Group in the commercial real estate industry on achieving the most efficient results. Joe has been selected for six consecutive years as a Georgia Rising Star recognizing him as one of the best young lawyers in the state from 2014 to 2020 in the areas of civil litigation defense and business litigation. Less than three percent of the lawyers in the State of Georgia are named to the list published annually by Super Lawyers magazine.",
  },
  {
    name: "Nejdra Nance",
    role: "Office Administrator",
    src: "/team/Nancy.jpg", // mapped to your requested name
    alt: "Nejdra Nance",
    bio: "Nejdra Nance has been an integral member of the hospitality industry since 2018, having previously worked with one of HKB Hotel Group’s sister companies before officially joining HKB in 2021. She brings a unique blend of administrative expertise and extensive experience in client management to her role. Nejdra oversees essential administrative functions, organizes official documentation, and coordinates executive travel itineraries, all while ensuring compliance with industry standards through effective collaboration with property managers. Her background as a Licensed Practical Nurse enhances her commitment to excellence in hospitality, allowing her to approach her responsibilities with a strong focus on service and care. Nejdra’s professionalism, compassion, and collaborative mindset make her an invaluable member of the HKB team, where she is dedicated to supporting colleagues and optimizing operational efficiency.",
  },
  {
    name: "Taqua Scoon",
    role: "Executive Assistant to COO",
    src: null, // Placeholder trigger
    alt: "Taqua Scoon",
    bio: "A hotelier with over 10 years of experience in the hospitality industry, Taqua Scoon brings a level head and balanced perspective to the HKB team. Prior to joining this results-driven team, Taqua served in a multitude of hotel capacities, including collaborative and supervisory roles with Hilton hotels. This multi-level experience and knowledge has allowed her to lead her teams to achieving several industry-recognized awards and high guest satisfaction. Throughout her career she has made it her mandate to serve in her earned capacity at a standard that is beyond reproach. Daily, she aims to maintain a high-spirited company culture that is inspired by the lessons learned throughout her career, as well as her multicultural roots.",
  },
  {
    name: "Deepak Dhal",
    role: "Accountant",
    src: null, // Placeholder trigger
    alt: "Deepak Dhal",
    bio: "Deepak Dhal began his career as an accountant with YATEEM Group in Dubai, where he worked from 2008 to 2015. Since 2015, he has continued his journey as an accountant in the USA and has been working with HKB Hotel Group for the past few years. Holding a Master’s degree in Business Studies from Tribhuvan University in Nepal (2004), Deepak brings strong accounting expertise along with a solid understanding of business and marketing, having previously managed his own business in Nepal. He is known for being hardworking, honest, and loyal, thriving in team environments while consistently striving to contribute his best towards achieving the company’s goals.",
  },
  {
    name: "SK Patel",
    role: "Renovations Project Manager",
    src: null, // Placeholder trigger
    alt: "SK Patel",
    bio: "S.K. Patel joined HKB Hotel Group as a Renovation Project Manager. He comes from a background in the Hospitality Industry where he Managed multiple properties and built ground up Hotels. He has worked in every department of the Hospitality industry. Before joining HKB Hotel Group he was working for a Procurement Company.",
  },
];
export default function TeamGrid() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Body scroll lock — prevents background scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? 0 : (i - 1 + TEAM.length) % TEAM.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((i) => (i === null ? 0 : (i + 1) % TEAM.length));
  }, []);

  return (
    <>
      <section className="w-full px-4 md:px-12 lg:px-12 xl:px-[120px] py-[80px] md:py-[120px] lg:py-[160px] border-t border-hkb-border-divider">
        <div className="reveal-in">
          <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-4">
            Leadership
          </p>
          <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white mb-10 lg:mb-16">
            Meet Your Team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, i) => (
            <TeamCard
              key={member.name}
              {...member}
              onClick={() => setSelectedIndex(i)}
            />
          ))}
        </div>
      </section>

      {/* Modal — AnimatePresence detects mount/unmount and runs exit animation */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <TeamModal
            key="team-modal"
            member={TEAM[selectedIndex]}
            memberIndex={selectedIndex}
            totalMembers={TEAM.length}
            onClose={handleClose}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </>
  );
}
