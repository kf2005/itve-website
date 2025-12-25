import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import SchoolIcon from "@mui/icons-material/School";
import EventNoteIcon from "@mui/icons-material/EventNote";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import { useTheme } from "@mui/material/styles";
import "../styles/Navbar.css";

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [open, setOpen] = useState(false);

  const navLinks = [
    { title: "Home", path: "/", icon: <HomeIcon /> },
    { title: "Courses", path: "/courses", icon: <SchoolIcon /> },
    { title: "Updates", path: "/updates", icon: <EventNoteIcon /> },
    { title: "Achievements", path: "/achievements", icon: <EmojiEventsIcon /> },
    { title: "About Us", path: "/about", icon: <InfoIcon /> },
    { title: "Contact", path: "/contact", icon: <ContactMailIcon /> },
  ];

  const toggleDrawer = () => setOpen(!open);

  return (
        <AppBar position="sticky" className="navbar" elevation={4} sx={{ backgroundColor: "#1A2B3C" }}>
        <Toolbar className="toolbar">
            <div className="logo">ITVE</div>

            {isMobile ? (
            <>
                <IconButton color="inherit" onClick={toggleDrawer}>
                <MenuIcon />
                </IconButton>
                <Drawer anchor="right" open={open} onClose={toggleDrawer}>
                <List sx={{ width: 250, padding: 2, backgroundColor: "#F8F5F0" }}>
                    {navLinks.map((link) => (
                    <ListItem key={link.title} onClick={() => setOpen(false)}>
                        <Link to={link.path} className="drawer-link">
                        {link.icon}
                        <ListItemText primary={link.title} sx={{ marginLeft: 1 }} />
                        </Link>
                    </ListItem>
                    ))}
                    <ListItem>
                    <Link to="/contact" style={{ width: "100%" }}>
                        <Button
                        variant="contained"
                        fullWidth
                        className="enroll-button"
                        >
                        Enroll Today
                        </Button>
                    </Link>
                    </ListItem>
                </List>
                </Drawer>
            </>
            ) : (
            <div className="nav-desktop">
                {navLinks.map((link) => (
                <Link key={link.title} to={link.path} className="nav-link">
                    {link.icon}
                    <span style={{ marginLeft: "5px" }}>{link.title}</span>
                </Link>
                ))}
                <Link to="/contact">
                    <Button variant="contained" className="enroll-button">Enroll Today</Button>
                </Link>
            </div>
            )}
        </Toolbar>
    </AppBar>

  );
}
