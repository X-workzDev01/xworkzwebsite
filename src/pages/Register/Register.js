import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Grid,
  Paper,
  Typography,
  Box,
  Alert,
  Container,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import React, { useEffect, useState } from "react";
import { Checkmark } from "react-checkmark";
import Popup from "reactjs-popup";
import "../Home/Home.css";
import { Urlconstant } from "../../constants/Urlconstant";
import { useSelector } from "react-redux";
import api from "../../api/axiosConfig";
import ServerError from "../../components/error/ServerError";

export const Register = () => {
  const dropdown = useSelector((state) => state.dropdowns.dropdown);

  const [usnCheck, setUsnCheck] = useState("");
  const [isopen, setIsopen] = useState(false);
  const [save, setSave] = useState("");
  const [btn, setbtn] = useState(false);
  const [registerData, setRegisterData] = useState({});
  const [autoSetWhatsAppNumber, setAutoSetWhatsAppNumber] = useState("");

  const [yearOfPassedOut] = useState([
    2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030,
  ]);

  const serverError = useSelector((state) => state.dropdowns.serverError);

  const [phoneNumberError, setPhoneNumberError] = useState("");
  const [wattsappNumberError, setWattsappNumberError] = useState("");
  const [usnError, setUsnError] = useState("");
  const [numberCheck, setNumberCheck] = useState(null);
  const [wattsappNumberCheck, setWattsappNumberCheck] = useState(null);

  const [emailCheck, setEmailCheck] = useState(null);
  const [emailError, setEmailError] = useState("");
  const [verifyHandaleEmail, setverifyHandleEmail] = useState("");
  const [verifyHandaleEmailerror, setverifyHandleEmailError] = useState("");

  const [existingDataPopup, setExistingDataPopup] = useState(false);
  const [existingDataMessage, setExistingDataMessage] = useState("");

  const [serverDown, setServerDown] = useState(false);

  const checkServerIssue = (error) => {
    const status = error.response?.status;

    return (
      !error.response ||
      status === 404 ||
      status === 502 ||
      status === 503 ||
      status === 504 ||
      status >= 500
    );
  };

  const handleExistingDataPopup = (message) => {
    setExistingDataMessage(message);
    setExistingDataPopup(true);
  };

  const handleNumberChange = (event) => {
    const { name } = event.target;

    if (name === "contactNumber") {
      numberCheckApi(registerData.contactNumber, name);
    }

    if (name === "wattsAppNumber" || autoSetWhatsAppNumber !== "") {
      if (name === "") {
        numberCheckApi(registerData.wattsAppNumber, name);
      } else {
        numberCheckApi(autoSetWhatsAppNumber, "wattsAppNumber");
      }
    }
  };

  const handleUsnCheck = (event) => {
    if (event.target.value.length >= 10 && event.target.value.length <= 12) {
      api
        .get(
          Urlconstant.url + `api/csr/checkUsn?usnNumber=${event.target.value}`,
          {
            headers: {
              spreadsheetId: Urlconstant.spreadsheetId,
            },
          },
        )
        .then((response) => {
          if (
            response.status === 200 &&
            response.data === "Usn Number Already Exists"
          ) {
            handleExistingDataPopup("Data Already Exists");
            setUsnCheck(response.data);
          } else {
            setUsnCheck(null);
          }
        })
        .catch((error) => {
          if (checkServerIssue(error)) {
            setServerDown(true);
          }
        });
    }
  };

  const numberCheckApi = (number, name) => {
    api
      .get(
        Urlconstant.url + `api/csr/checkcontactNumber?contactNumber=${number}`,
        {
          headers: {
            spreadsheetId: Urlconstant.spreadsheetId,
          },
        },
      )
      .then((response) => {
        if (name === "contactNumber" && number.length === 10) {
          if (
            response.status === 200 &&
            response.data === "Contact Number Already Exists"
          ) {
            handleExistingDataPopup("Data Already Exists");
            setNumberCheck(response.data);
          } else {
            setNumberCheck(null);
          }
        }

        if (name === "wattsAppNumber" && number.length === 10) {
          if (
            response.status === 200 &&
            response.data === "Contact Number Already Exists"
          ) {
            handleExistingDataPopup("Data Already Exists");
            setWattsappNumberCheck("whatsApp Number Already Exists");
          } else {
            setWattsappNumberCheck(null);
          }
        }
      })
      .catch((error) => {
        if (checkServerIssue(error)) {
          setServerDown(true);
        } else {
          console.log(error);
        }
      });
  };

  const handleSetData = (e) => {
    const re = /^\d{0,9}$/;
    setSave("");

    const { name, value } = e.target;

    if (name === "contactNumber") {
      setAutoSetWhatsAppNumber(value);
    }

    setRegisterData({ ...registerData, [name]: value });

    if (name === "email") {
      if (!value) {
        setEmailError("Email is required *");
        setverifyHandleEmail("");
        setEmailCheck("");
      } else if (
        !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/.test(value)
      ) {
        setEmailError("Invalid email address *");
        setverifyHandleEmail("");
        setverifyHandleEmailError("");
        setEmailCheck("");
      } else {
        validEmail(value);
        setEmailError("");
      }
    } else if (name === "usn") {
      if (!value) {
        setUsnError("USN is Required *");
        setUsnCheck("");
        setRegisterData.usn("");
      } else if (value.length >= 4 && value.length <= 18) {
        setUsnError("");
      } else {
        setUsnError("Enter Valid USN");
        setUsnCheck("");
        setRegisterData.usn("");
      }
    }

    if (name === "contactNumber") {
      if (!value || re.test(value)) {
        setPhoneNumberError("Contact number is required *");
        setNumberCheck(null);
      } else if (!/^\d+$/.test(value)) {
        setNumberCheck("");
        setPhoneNumberError("Enter Valid Contact Number");
      } else if (value.length !== 10) {
        setNumberCheck("");
        setPhoneNumberError("Enter Valid Contact Number");
      } else {
        setPhoneNumberError("");
      }
    }

    if (name === "wattsAppNumber") {
      if (!value || re.test(value)) {
        setAutoSetWhatsAppNumber("");
        setWattsappNumberError("Wattsapp number is required *");
        setWattsappNumberCheck(null);
      } else if (!/^\d+$/.test(value)) {
        setAutoSetWhatsAppNumber("");
        setWattsappNumberCheck("");
        setWattsappNumberError("Enter Valid wattsapp Number");
      } else if (value.length !== 10) {
        setAutoSetWhatsAppNumber("");
        setWattsappNumberCheck("");
        setWattsappNumberError("Enter Valid wattsapp Number");
      } else {
        setAutoSetWhatsAppNumber(value);
        setWattsappNumberError("");
      }
    }
  };

  const verifyEmail = (email) => {
    api
      .get(`${Urlconstant.url}api/verify-email?email=${email}`)
      .then((response) => {
        if (response.status === 200) {
          if (response.data === "accepted_email") {
            setverifyHandleEmailError("");
            setverifyHandleEmail(response.data);
          } else if (response.data === "rejected_email") {
            setverifyHandleEmailError("");
            setverifyHandleEmailError(response.data);
            setverifyHandleEmail("");
            setEmailError("");
            setEmailCheck("");
          } else {
            setverifyHandleEmail("");
            setverifyHandleEmailError(response.data);
          }
        } else {
          if (response.status === 500) {
            console.log("Internal Server Error:", response.status);
          } else {
            console.log("Unexpected Error:", response.status);
          }
        }
      })
      .catch((error) => {
        if (checkServerIssue(error)) {
          setServerDown(true);
        } else {
          console.log(error);
        }
      });
  };

  const handleEmailVeryfy = (e) => {
    if (emailCheck === "" && emailError === "") {
      verifyEmail(e.target.value);
    }
  };

  const handleEmail = (email) => {
    api
      .get(Urlconstant.url + `api/emailCheck?email=${email}`, {
        headers: {
          spreadsheetId: Urlconstant.spreadsheetId,
        },
      })
      .then((response) => {
        if (response.status === 201) {
          handleExistingDataPopup("Data Already Exists");
          setEmailCheck(response.data);
        } else {
          setEmailCheck("");
        }
      })
      .catch((error) => {
        if (checkServerIssue(error)) {
          setServerDown(true);
        }
      });
  };

  const validEmail = (email) => {
    handleEmail(email);
  };

  useEffect(() => {
    setRegisterData({});
  }, [save]);

  let isDiesabled;

  if (registerData !== null) {
    isDiesabled =
      !registerData.email ||
      !registerData.fullName ||
      phoneNumberError ||
      wattsappNumberError ||
      usnError ||
      emailCheck ||
      emailError ||
      numberCheck ||
      wattsappNumberCheck ||
      verifyHandaleEmailerror ||
      !registerData.contactNumber ||
      !registerData.usn ||
      !autoSetWhatsAppNumber ||
      !registerData.qualification ||
      !registerData.stream ||
      !registerData.yop ||
      !registerData.collegeName ||
      save ||
      usnCheck ||
      btn;
  }

  const handleSubmit = () => {
    setbtn(true);

    let offeredAs;

    if (registerData.yop === 2026) {
      offeredAs = "CSR Offered";
    } else if (registerData.yop === 2028 || registerData.yop === 2027) {
      offeredAs = "Internship";
    } else {
      offeredAs = "Non-CSR Offered";
    }

    const registerDto = {
      basicInfo: {
        contactNumber: registerData.contactNumber,
        email: registerData.email,
        traineeName: registerData.fullName,
      },
      alternateContactNumber: autoSetWhatsAppNumber,
      educationInfo: {
        collegeName: registerData.collegeName,
        qualification: registerData.qualification,
        stream: registerData.stream,
        yearOfPassout: registerData.yop,
      },
      usnNumber: registerData.usn,
      offeredAs: offeredAs,
    };

    api
      .post(Urlconstant.url + "api/csr/register", registerDto)
      .then((response) => {
        setIsopen(true);

        setTimeout(() => {
          setRegisterData([]);
          setAutoSetWhatsAppNumber("");
          setverifyHandleEmail("");
          setbtn(false);
          setSave(response.data);
          setIsopen(false);
        }, 4000);
      })
      .catch((error) => {
        setbtn(false);

        if (checkServerIssue(error)) {
          setServerDown(true);
        }
      });
  };

  if (serverDown || serverError) {
    return <ServerError />;
  }

  const popupContentStyle = {
    width: "min(400px, calc(100vw - 32px))",
    maxWidth: "100%",
    padding: "clamp(18px, 3vw, 30px)",
    borderRadius: "12px",
    textAlign: "center",
    backgroundColor: "#FFFFFF",
    boxSizing: "border-box",
  };

  return (
    <Container
      maxWidth="xl"
      sx={{
        width: "100%",
        boxSizing: "border-box",
        py: { xs: 2, sm: 3, md: 3, lg: 3 },
        px: { xs: 1.5, sm: 2, md: 3 },
        overflowX: "hidden",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          width: "100%",
        }}
      >
        <Grid container>
          <Grid
            item
            xs={12}
            md={5}
            sx={{
              background: "linear-gradient(135deg, #ff5e14 0%, #ff014f 100%)",
              color: "white",
              p: { xs: 2.5, sm: 3, md: 3, lg: 3.5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minWidth: 0,
            }}
          >
            <Typography
              variant="h4"
              component="h2"
              sx={{
                fontWeight: "bold",
                mb: { xs: 2, md: 2.5 },
                fontSize: {
                  xs: "1.65rem",
                  sm: "1.8rem",
                  md: "1.75rem",
                  lg: "2rem",
                },
                lineHeight: 1.25,
                overflowWrap: "break-word",
              }}
            >
              IT Training & Internship Opportunities
            </Typography>

            <Box
              sx={{
                mb: { xs: 2, md: 2.5 },
                textAlign: "center",
                width: "100%",
              }}
            >
              <Box
                component="img"
                src="https://raw.githubusercontent.com/x-workzdev/Xworkz-images/develop/Gallery/2.png"
                alt="Java Enterprise Application"
                sx={{
                  width: "100%",
                  maxWidth: { xs: "100%", md: 420 },
                  height: "auto",
                  display: "block",
                  mx: "auto",
                  borderRadius: "8px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                  objectFit: "contain",
                }}
              />
            </Box>

            <Typography
              variant="h6"
              sx={{
                mb: 1.5,
                fontWeight: "medium",
                fontSize: { xs: "1.05rem", md: "1.1rem" },
              }}
            >
              Build Your Skills. Launch Your Career.
            </Typography>

            <Box sx={{ mt: 2, mb: 2 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, mb: 1.5, fontSize: { xs: "1rem", md: "1.1rem" } }}
              >
                IT Training Programs
              </Typography>

              <Box component="ul" sx={{ pl: 2, mb: 2 }}>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Python Full Stack Development
                </Typography>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Java Full Stack Development
                </Typography>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Web Development
                </Typography>
                <Typography component="li" variant="body1">
                  Industry-Oriented Project Training
                </Typography>
              </Box>

              <Typography
                variant="h6"
                sx={{ fontWeight: 700, mb: 1.5, mt: 2, fontSize: { xs: "1rem", md: "1.1rem" } }}
              >
                VTU-Approved Internship Programs – 2027
              </Typography>

              <Box component="ul" sx={{ pl: 2, mb: 2 }}>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Python Full Stack Development
                </Typography>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Web Development Intern (React.js & Tailwind CSS)
                </Typography>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Enterprise Java Full Stack Development
                </Typography>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Frontend Web Development with React
                </Typography>
                <Typography component="li" variant="body1" sx={{ mb: 1 }}>
                  Generative AI with Java
                </Typography>
                <Typography component="li" variant="body1">
                  Software Intern (Full Stack Developer)
                </Typography>
              </Box>
            </Box>

            <Alert
              severity="info"
              sx={{
                backgroundColor: "rgba(255,255,255,0.2)",
                color: "white",
                "& .MuiAlert-message": {
                  minWidth: 0,
                },
              }}
            >
              <Typography variant="body2">
                X-WORKZ is listed as an approved company on the VTU
                Internship Portal for 2027 internship opportunities.
                Students can explore and apply through the official VTU portal.
              </Typography>
            </Alert>

            <Button
              component="a"
              href="https://vtu.internyet.in/companies/x-workz"
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              fullWidth
              sx={{
                mt: 2,
                py: 1.2,
                color: "#ff014f",
                backgroundColor: "#ffffff",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                },
              }}
            >
              View All 6 Internship Programs
            </Button>
          </Grid>

          <Grid
            item
            xs={12}
            md={7}
            sx={{
              p: { xs: 2.5, sm: 3, md: 3, lg: 3.5 },
              minWidth: 0,
              boxSizing: "border-box",
            }}
          >
            <Box sx={{ textAlign: "center", mb: { xs: 2, md: 2.5 } }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: "bold",
                  background:
                    "linear-gradient(45deg, #ff5e14 30%, #ff014f 90%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 1,
                  fontSize: {
                    xs: "1.8rem",
                    sm: "2rem",
                    md: "2rem",
                    lg: "2.2rem",
                  },
                }}
              >
                REGISTER HERE
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                }}
              >
                Register for IT training programs and explore internship opportunities with X-WORKZ.
              </Typography>
            </Box>

            {save && (
              <Alert severity="success" sx={{ mb: 2.5 }}>
                {save} - Please check your email for further details
              </Alert>
            )}

            <Grid container spacing={{ xs: 1.5, md: 1.75, lg: 2 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  value={registerData.fullName || ""}
                  onChange={handleSetData}
                  onBlur={handleNumberChange}
                  label="Full Name"
                  placeholder="Enter your full name"
                  name="fullName"
                  size="small"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  onChange={handleSetData}
                  onBlur={handleNumberChange}
                  placeholder="Enter Contact Number"
                  value={registerData.contactNumber || ""}
                  label="Contact Number"
                  name="contactNumber"
                  size="small"
                  error={!!phoneNumberError || !!numberCheck}
                  helperText={phoneNumberError || numberCheck}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  value={
                    autoSetWhatsAppNumber || registerData.wattsAppNumber || ""
                  }
                  onChange={handleSetData}
                  onBlur={handleNumberChange}
                  placeholder="Enter WhatsApp Number"
                  label="WhatsApp Number"
                  name="wattsAppNumber"
                  size="small"
                  error={!!wattsappNumberError || !!wattsappNumberCheck}
                  helperText={wattsappNumberError || wattsappNumberCheck}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  placeholder="Enter Email Address"
                  onChange={handleSetData}
                  onBlur={emailCheck || emailError ? "" : handleEmailVeryfy}
                  label="Email Address"
                  name="email"
                  value={registerData.email || ""}
                  size="small"
                  error={
                    !!emailError || !!emailCheck || !!verifyHandaleEmailerror
                  }
                  helperText={
                    emailError ||
                    emailCheck ||
                    verifyHandaleEmailerror ||
                    (verifyHandaleEmail && "Email verified successfully")
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  placeholder="Enter USN / Roll No"
                  onChange={handleSetData}
                  onBlur={handleUsnCheck}
                  label="USN / Roll No"
                  name="usn"
                  value={registerData.usn || ""}
                  size="small"
                  error={!!usnError || !!usnCheck}
                  helperText={usnError || usnCheck}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Qualification *</InputLabel>
                  <Select
                    value={registerData.qualification || ""}
                    label="Qualification *"
                    required
                    name="qualification"
                    onChange={handleSetData}
                  >
                    {dropdown && dropdown.qualification
                      ? dropdown.qualification.map((item, index) => (
                          <MenuItem value={item} key={index}>
                            {item}
                          </MenuItem>
                        ))
                      : ""}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Stream *</InputLabel>
                  <Select
                    value={registerData.stream || ""}
                    label="Stream *"
                    required
                    name="stream"
                    onChange={handleSetData}
                  >
                    {dropdown && dropdown.stream
                      ? dropdown.stream.map((item, index) => (
                          <MenuItem value={item} key={index}>
                            {item}
                          </MenuItem>
                        ))
                      : ""}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>College Name *</InputLabel>
                  <Select
                    value={registerData.collegeName || ""}
                    label="College Name *"
                    required
                    name="collegeName"
                    onChange={handleSetData}
                  >
                    {dropdown && dropdown.college
                      ? dropdown.college.map((item, index) => (
                          <MenuItem value={item} key={index}>
                            {item}
                          </MenuItem>
                        ))
                      : ""}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Year of Passing *</InputLabel>
                  <Select
                    value={registerData.yop || ""}
                    label="Year of Passing *"
                    required
                    name="yop"
                    onChange={handleSetData}
                  >
                    {yearOfPassedOut.map((item, index) => (
                      <MenuItem value={item} key={index}>
                        {item}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  aria-readonly
                  required
                  value={
                    registerData.yop
                      ? registerData.yop === 2025
                        ? "CSR"
                        : registerData.yop === 2028 || registerData.yop === 2027
                          ? "INTERNSHIP"
                          : "Non CSR"
                      : ""
                  }
                  placeholder="Offered As"
                  label="Offered As"
                  size="small"
                  InputProps={{
                    readOnly: true,
                  }}
                />
              </Grid>
            </Grid>

            <Box sx={{ textAlign: "center", mt: 2.5 }}>
              <Button
                onClick={handleSubmit}
                disabled={isDiesabled}
                variant="contained"
                size="large"
                sx={{
                  px: { xs: 3, sm: 4 },
                  py: 1,
                  fontSize: { xs: "1rem", md: "1.05rem" },
                  background:
                    "linear-gradient(45deg, #ff5e14 30%, #ff014f 90%)",
                  boxShadow: "0 3px 5px 2px rgba(255, 105, 135, .3)",
                  "&:hover": {
                    background:
                      "linear-gradient(45deg, #e05512 30%, #e00146 90%)",
                  },
                  "&:disabled": {
                    background: "#cccccc",
                    color: "#666666",
                  },
                }}
              >
                {btn ? "Processing..." : "Register Now"}
              </Button>
            </Box>

            <Alert severity="info" sx={{ mt: 2.5 }}>
              <Typography variant="body2">
                Explore IT training opportunities at X-WORKZ and discover
                our VTU-approved internship programs for 2027.
                Students interested in VTU internships can apply through
                the official VTU portal.
                If your college is not listed, choose "Others".
              </Typography>
            </Alert>

            <Box
              sx={{
                mt: 2,
                p: { xs: 1.5, sm: 2 },
                backgroundColor: "#f5f5f5",
                borderRadius: 1,
                minWidth: 0,
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontWeight: "bold", color: "#ff5e14", mb: 0.5 }}
              >
                For queries, contact:
              </Typography>
              <Typography
                variant="body2"
                sx={{ overflowWrap: "anywhere", lineHeight: 1.6 }}
              >
                Kousalya: 9845658883 | Mamatha: 9886971480 | Bhumika Rathore:
                9886971483
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      <Popup
        open={isopen}
        onClose={() => setIsopen(false)}
        modal
        closeOnDocumentClick
        contentStyle={popupContentStyle}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Checkmark size="5rem" color="#ff5e14" />
          <Typography
            variant="h5"
            sx={{
              mt: 2,
              color: "#ff5e14",
              fontWeight: "bold",
              fontSize: { xs: "1.2rem", sm: "1.5rem" },
            }}
          >
            Registration Successful!
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            {registerData.fullName} has been registered successfully.
          </Typography>
        </Box>
      </Popup>

      <Popup
        open={existingDataPopup}
        onClose={() => setExistingDataPopup(false)}
        modal
        closeOnDocumentClick
        contentStyle={{
          ...popupContentStyle,
          position: "relative",
        }}
      >
        <IconButton
          onClick={() => setExistingDataPopup(false)}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: "grey.500",
          }}
        >
          <CloseIcon />
        </IconButton>

        <Box>
          <Typography
            variant="h6"
            sx={{
              color: "#ff014f",
              mb: 2,
              fontWeight: "bold",
              pr: 3,
            }}
          >
            {existingDataMessage}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Your data is already registered with us.
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Please contact our HR team for assistance.
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mt: 3,
              mb: 3,
            }}
          >
            <Typography variant="body2" sx={{ textAlign: "center" }}>
              <strong>Kousalya:</strong> 9845658883
            </Typography>
            <Typography variant="body2" sx={{ textAlign: "center" }}>
              <strong>Mamatha:</strong> 9886971480
            </Typography>
            <Typography variant="body2" sx={{ textAlign: "center" }}>
              <strong>Bhumika Rathore:</strong> 9886971483
            </Typography>
          </Box>
        </Box>
      </Popup>
    </Container>
  );
};