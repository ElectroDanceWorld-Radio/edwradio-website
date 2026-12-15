interface JoinPageClientProps {
  dict: {
    header: {
      nav: {
        join: string;
      };
    };
    aboutPage: {
      joinUs: string;
      join: string;
      joinVolunteer: string;
      joinLink: string;
      joinVolunteerLink: string;
      djBenefitsList: string[];
      joinNow: string;
      volunteerBenefits: string;
      volunteerBenefitsList: string[];
    };
  };
}

export default function JoinPageClient({ dict }: JoinPageClientProps) {
  const { aboutPage } = dict;

  return (
    <section className="py-[50px] bg-grid-pattern relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div id="join-options" className="animate-fade-in-up-delay-1">
          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gradient mb-3 title-bg">
                {aboutPage.join}
              </h2>
              <div className="section-divider max-w-xs mx-auto" />
            </div>
            <ul className="space-y-4 max-w-3xl mx-auto">
              {aboutPage.djBenefitsList.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-300">
                  <span className="text-purple-400 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-center mt-8">
              <a
                href={aboutPage.joinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl py-4 px-10 text-lg text-white font-bold no-underline border-2 border-purple-500 hover:bg-purple-500/30 transition-all duration-300 flex items-center gap-3 hover:scale-105"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                </svg>
                {aboutPage.joinNow}
              </a>
            </div>
          </div>

          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gradient mb-3 title-bg">
                {aboutPage.joinVolunteer}
              </h2>
              <div className="section-divider max-w-xs mx-auto" />
            </div>
            <ul className="space-y-4 max-w-3xl mx-auto">
              {aboutPage.volunteerBenefitsList.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-300">
                  <span className="text-purple-400 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-center mt-8">
              <a
                href={aboutPage.joinVolunteerLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl py-4 px-10 text-lg text-white font-bold no-underline border-2 border-purple-500 hover:bg-purple-500/30 transition-all duration-300 flex items-center gap-3 hover:scale-105"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                </svg>
                {aboutPage.joinNow}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}