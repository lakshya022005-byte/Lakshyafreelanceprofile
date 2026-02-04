import { ExternalLink, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  category: string;
}

export function ProjectCard({ title, description, image, category }: ProjectCardProps) {
  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden group border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col bg-white">
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img 
            src={image} 
            alt={title} 
            className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button variant="secondary" className="gap-2">
              <Eye className="w-4 h-4" /> View Demo
            </Button>
          </div>
        </div>
        <CardHeader className="p-5">
          <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">{category}</div>
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{title}</CardTitle>
          <CardDescription className="line-clamp-2 mt-2 text-base">
            {description}
          </CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  );
}
