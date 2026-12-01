import { Card, Typography } from "@mui/material";

/* Builds the Hero About Me cards */
export default function AboutCard({ title, children, labelPosition = "left" }) {
    return (
        <Card component="fieldset" variant="outlined"
            sx={{
                border: "1px solid",
                borderColor: "primary.main",
                borderRadius: 2,
                p: 2,
                m: 0,
                minWidth: 0,

                "& legend": {
                    marginLeft: labelPosition === "right" ? "auto" : 0,
                    marginRight: labelPosition === "left" ? "auto" : 0,
                    padding: "0 8px"
                },
            }}>
            <Typography component="legend" variant="aboutLabel" sx={{ px: 1 }}>
                {title}
            </Typography>

            {children}
        </Card>
    );
}