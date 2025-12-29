'use client';

import { ArrowRight } from 'lucide-react';

import { useRouter } from '@/core/i18n/navigation';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card';
import { cn } from '@/shared/lib/utils';

export default function Page() {
  const router = useRouter();
  const videoUrl = ''; // Add your video URL here

  const handleStartInterview = () => {
    router.push('/mock-interview');
  };

  return (
    <div className="relative flex h-full w-full flex-1 flex-col overflow-hidden">
      {/* Video Background */}
      {videoUrl && (
        <video
          className="absolute inset-0 z-0 h-full w-full scale-110 object-cover blur-xs"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-black/70" />
      {/* Content */}
      <div className="relative z-20 mt-12 flex flex-col items-center">
        <button
          className="bg-primary text-primary-foreground hover:bg-primary/90 box-border inline-flex h-12 w-full max-w-xl cursor-pointer touch-manipulation items-center justify-center overflow-hidden rounded-xs border-0 px-4 font-mono leading-none whitespace-nowrap no-underline shadow-sm transition-all duration-150 ease-in-out hover:-translate-y-0.5 hover:shadow-md focus:shadow-md active:translate-y-0.5 active:shadow-sm"
          role="button"
        >
          Don't leave it to luck. Let AI guide your next move!
        </button>
        <p className="mt-16 text-center text-5xl font-bold text-white">
          Talk to Anna
        </p>

        <div className="mt-24 min-h-12 w-48">
          <button
            onClick={handleStartInterview}
            className={cn(
              'group bg-primary hover:bg-primary/10 font-base flex h-12 w-48 items-center justify-center gap-3 rounded-lg p-2 transition-colors duration-100 ease-in-out'
            )}
          >
            <span
              className={cn(
                'text-primary-foreground group-hover:text-primary transition-colors duration-100 ease-in-out'
              )}
            >
              Start Interview
            </span>
            <div
              className={cn(
                'relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full transition-transform duration-100',
                'bg-primary-foreground group-hover:bg-primary'
              )}
            >
              <div className="absolute left-0 flex h-7 w-14 -translate-x-1/2 items-center justify-center transition-all duration-200 ease-in-out group-hover:translate-x-0">
                <ArrowRight
                  size={16}
                  className={cn(
                    'text-primary-foreground size-7 transform p-1 opacity-0 group-hover:opacity-100'
                  )}
                />
                <ArrowRight
                  size={16}
                  className={cn(
                    'text-primary size-7 transform p-1 opacity-100 transition-transform duration-300 ease-in-out group-hover:opacity-0'
                  )}
                />
              </div>
            </div>
          </button>
        </div>

        <div className="mt-40 flex w-full max-w-6xl flex-row items-start justify-center gap-6 px-4">
          <Card className="group max-w-sm flex-1 cursor-pointer border-white/30 bg-transparent transition-all duration-300 ease-in-out hover:border-white/60 hover:bg-white/5 hover:shadow-lg hover:shadow-white/20">
            <CardHeader>
              <div className="group-hover:bg-primary mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-500 transition-all duration-300 ease-in-out group-hover:scale-110">
                <span className="text-lg font-semibold text-white transition-all duration-300 ease-in-out">
                  1
                </span>
              </div>
              <CardTitle className="group-hover:text-primary text-lg text-white transition-colors duration-300 ease-in-out">
                Select AI Interviewer
              </CardTitle>
              <CardDescription className="text-white/50 transition-colors duration-300 ease-in-out group-hover:text-white/70">
                Choose a specialized AI mentor from our diverse panel
              </CardDescription>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
          <Card className="group max-w-sm flex-1 cursor-pointer border-white/30 bg-transparent transition-all duration-300 ease-in-out hover:border-white/60 hover:bg-white/5 hover:shadow-lg hover:shadow-white/20">
            <CardHeader>
              <div className="group-hover:bg-primary mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-500 transition-all duration-300 ease-in-out group-hover:scale-110">
                <span className="text-lg font-semibold text-white transition-all duration-300 ease-in-out">
                  2
                </span>
              </div>
              <CardTitle className="group-hover:text-primary text-lg text-white transition-colors duration-300 ease-in-out">
                Define Role & Stage
              </CardTitle>
              <CardDescription className="text-white/50 transition-colors duration-300 ease-in-out group-hover:text-white/70">
                Specify your target job title and interview rounds
              </CardDescription>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
          <Card className="group max-w-sm flex-1 cursor-pointer border-white/30 bg-transparent transition-all duration-300 ease-in-out hover:border-white/60 hover:bg-white/5 hover:shadow-lg hover:shadow-white/20">
            <CardHeader>
              <div className="group-hover:bg-primary mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-500 transition-all duration-300 ease-in-out group-hover:scale-110">
                <span className="text-lg font-semibold text-white transition-all duration-300 ease-in-out">
                  3
                </span>
              </div>
              <CardTitle className="group-hover:text-primary text-lg text-white transition-colors duration-300 ease-in-out">
                Customize Questions
              </CardTitle>
              <CardDescription className="text-white/50 transition-colors duration-300 ease-in-out group-hover:text-white/70">
                Curate your practice set or let our AI generate personalized
                questions
              </CardDescription>
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
