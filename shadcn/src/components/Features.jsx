import { cloneElement } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Gauge,
  Layout,
  Rocket,
  Zap,
  Link,
  ShieldCheck,
  Smartphone,
  Library,
} from "lucide-react";

const features = [
  {
    title: "Performance Optimization",
    description:
      "Enhancing React apps by minimizing re-renders, lazy loading components, and utilizing memoization techniques for improved performance and speed.",
    icon: <Gauge />,
    iconColor: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Redux State Management",
    description:
      "Efficiently manage complex application state using Redux Toolkit, providing simplified syntax and built-in best practices for developers.",
    icon: <Layout />,
    iconColor: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Tailwind Responsive Design",
    description:
      "Create responsive web interfaces effortlessly using Tailwind CSS utility classes, ensuring a consistent experience across all device sizes.",
    icon: <Smartphone />,
    iconColor: "text-blue-400",
    bgColor: "bg-blue-50",
  },
  {
    title: "Vite Production Deployment",
    description:
      "Streamline the deployment process of Vite-based projects to production environments with optimized build configurations and deployment strategies.",
    icon: <Zap />,
    iconColor: "text-orange-500",
    bgColor: "bg-orange-50",
  },
  {
    title: "React Library Integration",
    description:
      "Seamlessly add functionality to React applications by integrating third-party libraries, ensuring smooth interactions and enhanced capabilities.",
    icon: <Library />,
    iconColor: "text-sky-500",
    bgColor: "bg-sky-50",
  },
  {
    title: "React App Authentication",
    description:
      "Secure React applications with robust authentication mechanisms, using libraries like Firebase, Auth0, or custom JWT-based solutions.",
    icon: <ShieldCheck />,
    iconColor: "text-green-600",
    bgColor: "bg-green-50",
  },
];

export default function Features() {
  return (
    <section className="container-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {features.map((item, i) => (
        <div
          key={i}
          className="flex flex-col gap-4 hover:shadow-lg transition-all p-6 rounded-2xl border border-transparent hover:border-slate-100"
        >
          <div className="flex items-center gap-4">
            <div
              className={`p-3 rounded-xl w-fit ${item.bgColor} ${item.iconColor}`}
            >
              {cloneElement(item.icon, { size: 24, strokeWidth: 2.5 })}
            </div>
            <h4 className="font-medium text-lg tracking-tight">{item.title}</h4>
          </div>

          <div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
