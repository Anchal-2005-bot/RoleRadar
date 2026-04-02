import { motion } from "framer-motion";
import { useMemo } from "react";

interface ConstellationGraphProps {
  skills: string[];
  missingSkills?: string[];
}

export const ConstellationGraph = ({ skills, missingSkills = [] }: ConstellationGraphProps) => {
  // Generate random positions for stars
  const nodes = useMemo(() => {
    const allSkills = [...skills.map(s => ({ name: s, has: true })), ...missingSkills.map(s => ({ name: s, has: false }))];
    return allSkills.map((skill, index) => ({
      ...skill,
      id: index,
      x: 10 + Math.random() * 80, // percentage 10-90
      y: 10 + Math.random() * 80, // percentage 10-90
    }));
  }, [skills, missingSkills]);

  return (
    <div className="relative w-full h-64 glass-panel rounded-2xl overflow-hidden mt-6">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        {/* Draw connections */}
        {nodes.map((node, i) => {
          if (i === nodes.length - 1) return null;
          const nextNode = nodes[i + 1];
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${nextNode.x}%`}
              y2={`${nextNode.y}%`}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: i * 0.1 }}
            />
          );
        })}
      </svg>
      {nodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="absolute flex items-center justify-center group"
          style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <div 
            className={`w-3 h-3 rounded-full shadow-[0_0_10px_2px_currentColor] cursor-help transition-transform hover:scale-150 ${node.has ? 'text-primary bg-primary' : 'text-muted-foreground bg-muted-foreground'}`}
          />
          <div className="absolute top-4 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm border border-white/10 text-xs px-2 py-1 rounded whitespace-nowrap z-20 pointer-events-none">
            {node.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
