
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent
} from "@mui/material";
import { Urlconstant } from "../../constants/Urlconstant";
import { useParams } from "react-router-dom";

const VerifyCertificate = () => {
  const [certificateDetails, setCertificateDetails] = useState(null);
  const [showInvalidPopup, setShowInvalidPopup] = useState(false);
  const [loading, setLoading] = useState(true);
  const { uniqueId, certificateType } = useParams();

  useEffect(() => {
    if (!uniqueId || uniqueId.trim() === "") {
      setShowInvalidPopup(true);
      setLoading(false);
      return;
    }

    const apiUrl =
      `${Urlconstant.url}api/getDetailsByUniqueId` +
      `?uniqueId=${encodeURIComponent(uniqueId)}` +
      (certificateType
        ? `&certificateType=${encodeURIComponent(certificateType)}`
        : "");

    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("API response not OK");
        }
        return response.json();
      })
      .then((data) => {
        if (
          !data ||
          !data.basicInfo ||
          !data.adminDto ||
          !data.adminDto.updatedOn ||
          data.adminDto.updatedOn === "NA"
        ) {
          setShowInvalidPopup(true);
        } else {
          setCertificateDetails(data);
        }
      })
      .catch(() => {
        setShowInvalidPopup(true);
      })
      .finally(() => setLoading(false));
  }, [uniqueId, certificateType]);

  if (showInvalidPopup) {
    return (
      <Dialog
        open={true}
        PaperProps={{
          sx: {
            width: "100%",
            maxWidth: 420,
            mx: 2,
            borderRadius: 2
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>
          Invalid Certificate
        </DialogTitle>
        <DialogContent sx={{ pb: 3 }}>
          <Typography>
            This certificate could not be verified. Please check the unique ID
            or try again later.
          </Typography>
        </DialogContent>
      </Dialog>
    );
  }

  if (loading || !certificateDetails) {
    return null;
  }

  const { basicInfo, educationInfo, csrDto, adminDto } = certificateDetails;

  const isInternship = certificateType === "INTERNSHIP";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: {
          xs: 1.5,
          sm: 2,
          md: 3,
          lg: 3
        },
        overflowX: "hidden"
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: "100%",
          maxWidth: {
            xs: "100%",
            sm: 700,
            md: 760,
            lg: 800
          },
          minWidth: 0,
          boxSizing: "border-box",
          p: {
            xs: 2,
            sm: 3,
            md: 3.5,
            lg: 4
          },
          borderRadius: {
            xs: 2,
            sm: 3
          }
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            width: "100%",
            minWidth: 0,
            gap: 1,
            mb: {
              xs: 2,
              sm: 3,
              md: 3
            }
          }}
        >
          <Box
            component="img"
            src="https://vajiram-prod.s3.ap-south-1.amazonaws.com/Ministry_of_Micro_Small_Medium_Enterprises_f68dd0df33.jpg"
            alt="MSME Logo"
            sx={{
              width: {
                xs: 65,
                sm: 100,
                md: 125,
                lg: 140
              },
              maxWidth: "30%",
              height: "auto",
              objectFit: "contain"
            }}
          />

          <Box
            component="img"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST4MLa7W2jjHbAwq7SEZ5VQUEFVB4ORJpnsw&s"
            alt="Center Mark"
            sx={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: {
                xs: 48,
                sm: 65,
                md: 80,
                lg: 90
              },
              maxWidth: "20%",
              height: "auto",
              objectFit: "contain"
            }}
          />

          <Box
            component="img"
            src="https://www.x-workz.in/Logo.png"
            alt="X-Workz Logo"
            sx={{
              width: {
                xs: 65,
                sm: 100,
                md: 125,
                lg: 140
              },
              maxWidth: "30%",
              height: "auto",
              objectFit: "contain"
            }}
          />
        </Box>

        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: "bold",
            textAlign: "center",
            lineHeight: 1.3,
            overflowWrap: "break-word",
            fontSize: {
              xs: "1.3rem",
              sm: "1.7rem",
              md: "1.9rem",
              lg: "2rem"
            },
            mb: {
              xs: 2,
              sm: 2.5,
              md: 3
            }
          }}
        >
          {isInternship
            ? "X-workz Internship Certificate is successfully verified"
            : "X-workz Certificate is successfully verified"}
        </Typography>

        <Grid
          container
          spacing={{
            xs: 1.5,
            sm: 2,
            md: 2
          }}
          sx={{
            mt: {
              xs: 1,
              sm: 2
            },
            minWidth: 0
          }}
        >
          <Grid item xs={12}>
            <Typography
              variant="h6"
              sx={{
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.15rem"
                },
                lineHeight: 1.6,
                overflowWrap: "anywhere"
              }}
            >
              <strong>Unique ID:</strong> {csrDto?.uniqueId || "NA"}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="h6"
              sx={{
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.15rem"
                },
                lineHeight: 1.6,
                overflowWrap: "anywhere"
              }}
            >
              <strong>Issued To:</strong> {basicInfo?.traineeName || "NA"}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="h6"
              sx={{
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.15rem"
                },
                lineHeight: 1.6,
                overflowWrap: "anywhere"
              }}
            >
              <strong>College Name:</strong>{" "}
              {educationInfo?.collegeName || "NA"}
            </Typography>
          </Grid>

          {isInternship && (
            <Grid item xs={12}>
              <Typography
                variant="h6"
                sx={{
                  fontSize: {
                    xs: "0.95rem",
                    sm: "1.1rem",
                    md: "1.15rem"
                  },
                  lineHeight: 1.6,
                  overflowWrap: "anywhere"
                }}
              >
                <strong>Designation:</strong> Software Intern
              </Typography>
            </Grid>
          )}

          <Grid item xs={12}>
            <Typography
              variant="h6"
              sx={{
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.15rem"
                },
                lineHeight: 1.6,
                overflowWrap: "anywhere"
              }}
            >
              <strong>Issued On:</strong> {adminDto.updatedOn}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default VerifyCertificate;
