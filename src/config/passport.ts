import {
  Strategy as JwtStrategy,
  ExtractJwt,
  StrategyOptionsWithRequest,
  VerifiedCallback,
} from "passport-jwt";
import { User } from "../auth/auth.user.model";
import dotenv from "dotenv";
dotenv.config();

import { PassportStatic } from "passport";

interface JwtPayload {
  sub: string;
  iat?: number;
  exp?: number;
}

const options: StrategyOptionsWithRequest = {
  jwtFromRequest: (req) => req?.cookies?.access_token,
  secretOrKey: process.env.SECRET_KEY!,
  passReqToCallback: true,
};

export const configurePassport = (passport: PassportStatic) => {
  passport.use(
    new JwtStrategy(
      options,
      async (req, payload: JwtPayload, done: VerifiedCallback) => {
        try {
          const user = await User.findByPk(payload.sub);
          if (user) {
            return done(null, user);
          } else {
            return done(null, false);
          }
        } catch (error) {
          return done(error, false);
        }
      },
    ),
  );
};
