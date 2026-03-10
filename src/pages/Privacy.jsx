import { motion } from 'framer-motion';

const Privacy = () => {
  const lastUpdated = "March 10, 2026";

  return (
    <div className="py-24 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-800 shadow-xl"
        >
          <h1 className="text-4xl font-black text-primary dark:text-white mb-2">Privacy Policy</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-10 italic">Last Updated: {lastUpdated}</p>

          <div className="space-y-8 text-slate-600 dark:text-slate-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">1. Introduction</h2>
              <p>
                Welcome to Buildora. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">2. The Data We Collect</h2>
              <p>
                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
              </p>
              <ul className="list-disc ml-6 mt-4 space-y-2">
                <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
                <li><strong>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
                <li><strong>Usage Data:</strong> includes information about how you use our website, products and services (such as AI Planner inputs).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">3. How We Use Your Data</h2>
              <p>
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc ml-6 mt-4 space-y-2">
                <li>To provide you with AI-driven construction estimates and reports.</li>
                <li>To manage our relationship with you, including notification about changes to our terms or privacy policy.</li>
                <li>To improve our website, services, and customer experience through data analytics.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">4. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. For example, we use Firebase Authentication and secure cloud storage to protect your account details and project data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">5. Your Legal Rights</h2>
              <p>
                Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access to your personal data, request correction of your personal data, request erasure of your personal data, and object to processing of your personal data.
              </p>
            </section>

            <section className="pt-8 border-t border-slate-100 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">6. Contact Us</h2>
              <p className="mb-4">
                If you have any questions about this privacy policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                <p className="font-bold text-primary dark:text-white mb-1">Waliullah Kawsar</p>
                <p>Alhera Nagar Bera Pabna</p>
                <p>Email: <a href="mailto:waliullahkawsar8@gmail.com" className="text-accent hover:underline">waliullahkawsar8@gmail.com</a></p>
                <p>Phone: +8801303950831</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
