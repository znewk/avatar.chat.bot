import { Box } from "@mui/material";

export function TypingDots() {
  return (
    <Box sx={{ display: "inline-flex", gap: .5, alignItems: "flex-end" }}>
      {[0,1,2].map(i => (
        <Box key={i} sx={{
          width: 6, height: 6, borderRadius: "50%", bgcolor: "text.secondary",
          opacity: .6,
          animation: "typing .9s infinite",
          animationDelay: `${i*0.15}s`,
          "@keyframes typing": {
            "0%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-3px)" },
            "100%": { transform: "translateY(0)" },
          }
        }} />
      ))}
    </Box>
  );
}
