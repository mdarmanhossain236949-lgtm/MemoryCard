import React from 'react';
import { Mail } from 'lucide-react';

interface InfoPageProps {
  type: 'privacy' | 'terms' | 'contact';
}

export const InfoPage: React.FC<InfoPageProps> = ({ type }) => {
  if (type === 'privacy') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="font-editorial text-3xl font-semibold text-[#F3E9D8]">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#C8B8A2]">
          <p>
            Our MemoryCard আপনার গোপনীয়তাকে সর্বোচ্চ সম্মান করে। এই ওয়েবসাইটে কোনো অ্যাকাউন্ট তৈরি বা লগইন করার প্রয়োজন নেই।
          </p>
          <p>
            আপনার পছন্দের পোস্টকার্ড, উক্তি এবং গ্যালারির ছবিগুলো শুধুমাত্র আপনার ব্রাউজারের লোকাল স্টোরেজে (localStorage) সংরক্ষিত থাকে। আপনার লেখা কোনো বার্তা আমাদের সার্ভারে সংরক্ষণ করা হয় না।
          </p>
          <p>
            সমস্ত মেমোরি কার্ড রেন্ডারিং এবং HD ডাউনলোড সম্পূর্ণভাবে আপনার নিজস্ব ডিভাইসে সম্পন্ন হয়।
          </p>
        </div>
      </div>
    );
  }

  if (type === 'terms') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="font-editorial text-3xl font-semibold text-[#F3E9D8]">
          Terms of Service
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#C8B8A2]">
          <p>
            Our MemoryCard ওয়েবসাইটের সমস্ত প্রি-ডিজাইনড পোস্টকার্ড টেমপ্লেট, ভিন্টেজ গ্যালারি আর্টওয়ার্ক এবং বাংলা উক্তি ব্যক্তিগত ভালোবাসা ও স্মৃতি বিনিময়ের জন্য উন্মুক্ত।
          </p>
          <p>
            আপনি বিনামূল্যে আপনার প্রিয়জনের জন্য কার্ড কাস্টমাইজ করতে এবং সোশ্যাল মিডিয়া বা ব্যক্তিগতভাবে শেয়ার করতে ডাউনলোড করতে পারবেন। বাণিজ্যিক পুনঃবিক্রয় বা স্বয়ংক্রিয় স্ক্র্যাপিং অনুমোদিত নয়।
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-editorial text-3xl font-semibold text-[#F3E9D8]">
        Contact Us
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#B8A995]">
        Our MemoryCard সম্পর্কে যেকোনো মতামত, নতুন বাংলা উক্তির পরামর্শ অথবা ডিজাইন অনুরোধের জন্য আমাদের সাথে যোগাযোগ করুন।
      </p>
      <div className="mt-8 rounded-xl border border-[#C9A55C]/25 bg-[#140F0C] p-6">
        <div className="flex items-center gap-3 text-[#E3C27A]">
          <Mail className="h-5 w-5" />
          <span className="font-editorial text-lg font-medium text-[#F3E9D8]">
            archive@ourmemorycard.com
          </span>
        </div>
        <p className="mt-2 text-xs text-[#9A8A76]">
          পুরনো দিনের অনুভূতি, আজকের ভালোবাসার জন্য।
        </p>
      </div>
    </div>
  );
};
