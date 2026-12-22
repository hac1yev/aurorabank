import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { FormGrid } from "../../components/mui/FormGrid";
import { zodResolver } from "@hookform/resolvers/zod";
import { createLoginSchema } from "./schema/LoginPageSchema";
import type z from "zod/v3";
import { RHFTextfield } from "../../components/rhf/Textfield";
import { Link } from "react-router-dom";

export const LoginPage = () => {
  const loginSchema = createLoginSchema();

  type LoginFormData = z.infer<typeof loginSchema>;

  const method = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const { handleSubmit, formState } = method;

  const onSubmit = (data: LoginFormData) => {
    console.log(data);
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 700, mx: "auto", p: { xs: 2, sm: 3 } }}>
      <Typography variant="h5" component="h1" gutterBottom>
        Login Form
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Please enter your email and password to login.
      </Typography>
      <FormProvider {...method}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container>
            <FormGrid size={12}>
              <RHFTextfield
                name="email"
                placeholder="Enter email"
                label="Email"
                sx={{ mb: 2 }}
              />
            </FormGrid>
            <FormGrid size={12}>
              <RHFTextfield
                name="password"
                placeholder="Enter password"
                label="Password"
                type="password"
                sx={{ mb: 1 }}
              />
            </FormGrid>
            <Stack direction="row" sx={{ flex: 1, display: "flex", justifyContent: "space-between", mb: 2 }}>
              <Link to="/forgot-password">
                <Typography variant="body2" color="primary" sx={{ textDecoration: "underline" }}>
                  Forgot Password?
                </Typography>
              </Link>
              <Link to="/register">
                <Typography variant="body2" color="primary" sx={{ textDecoration: "underline" }}>
                  Don't have an account? Register
                </Typography>
              </Link>
            </Stack>
            <Button
              type="submit"
              variant="contained"
              // disabled={true}
              sx={{ width: "100%" }}
            >
              Submit
            </Button>
          </Grid>
        </form>
      </FormProvider>
    </Box>
  );
};
