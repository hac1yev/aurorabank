import { z } from "zod/v3";
import { EMAIL_REGEX, PASSWORD_REGEX } from "../../../consts";

export const createLoginSchema = () => {
  const defaultMessage = "This field is required";

  const emailSchema = z.string().min(1, defaultMessage).regex(EMAIL_REGEX, {
    message: "Email address is not correct",
  });

  const passwordSchema = z
    .string()
    .min(1, defaultMessage)
    .regex(PASSWORD_REGEX, {
      message: "Password is not correct",
    });

  return z.object({
    email: emailSchema,
    password: passwordSchema,
  });
};
