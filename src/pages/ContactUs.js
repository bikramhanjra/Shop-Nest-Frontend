import Ui from "../layout/Ui";
import {
  Box,
  TableCell,
  TableContainer,
  TableHead,
  TableBody,
  Typography,
  TableRow,
  Paper,
} from "@mui/material";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
export default function Contact() {
  return (
    <Ui>
      <Box
        sx={{
          my: 8,
          mx: 10,
          "& h4": { fontWeight: "bold", mb: 1 },
          "& p": { textAlign: "justify" },
        }}
      >
        <Typography variant="h4" style={{color:"#545454"}}>Contact My Shop</Typography>
        <p style={{color:"#545454"}}>
          Have questions or feedback? We're here to help! Reach out to us for
          reservations, catering, or general inquiries. Call, email, or
          visit—we’d love to hear from you!
        </p>
      </Box>
      <Box sx={{m:3}}>
        <TableContainer component={Paper}>
          <TableHead aria-label="contact table">
            <TableRow>
              <TableCell sx={{bgcolor:'#545454', color:'white', width:'100vw', fontSize:'2rem'}}>Contact Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell sx={{ width:'100vw', color:"#545454", fontSize:'1.5rem', '@media (max-width:600px)':{
                fontSize:'1rem'
              }}}>
                <SupportAgentIcon/> 1800-0000-000 (tollfree)
              </TableCell>
            </TableRow>
             <TableRow>
              <TableCell sx={{ width:'100vw', color:"#545454",fontSize:'1.5rem', '@media (max-width:600px)':{
                fontSize:'1rem'
              }}}>
                <EmailIcon/> shopNest@gmail.com
              </TableCell>
            </TableRow>
             <TableRow>
              <TableCell sx={{ width:'100vw', fontSize:'1.5rem', color:"#545454",'@media (max-width:600px)':{
                fontSize:'1rem'
              }}}>
                <CallIcon/> 9090080800
              </TableCell>
            </TableRow>
          </TableBody>
        </TableContainer>
      </Box>
    </Ui>
  );
}
