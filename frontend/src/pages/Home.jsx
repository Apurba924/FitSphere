import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Apple, BarChart3, ChevronRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8 overflow-hidden">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#86efac] to-[#22c55e] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>
        
        <div className="mx-auto max-w-2xl py-24 sm:py-32 lg:py-40 text-center">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
              Announcing our new smart meal recommendations.{' '}
              <a href="#" className="font-semibold text-healthGreen-600">
                <span className="absolute inset-0" aria-hidden="true" />
                Read more <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Eat smarter, live <span className="text-healthGreen-500">better.</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            FitSphere helps you track your meals, monitor your daily calories, and discover personalized, healthy meal recommendations based on your goals and lifestyle.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              to="/register"
              className="rounded-md bg-healthGreen-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-healthGreen-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-healthGreen-600 flex items-center gap-2"
            >
              Get started <ChevronRight className="h-4 w-4" />
            </Link>
            <Link to="/login" className="text-sm font-semibold leading-6 text-gray-900">
              Log in <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Section */}
      <div className="py-24 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-healthGreen-600">Healthier Choices</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to manage your diet
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-healthGreen-500">
                    <Apple className="h-6 w-6 text-white" />
                  </div>
                  Smart Recommendations
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">Get meal suggestions based on your dietary preferences, goals, and even the time of day.</dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-healthGreen-500">
                    <Activity className="h-6 w-6 text-white" />
                  </div>
                  Calorie Tracking
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">Easily log your meals and track your daily macronutrients (protein, carbs, fat) and calories.</dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-healthGreen-500">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  Progress Insights
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">Visualize your eating habits over time with beautiful, interactive charts and dashboard stats.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
