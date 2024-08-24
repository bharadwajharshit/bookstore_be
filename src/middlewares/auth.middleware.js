import jwt from '../services/jwt.service.js';
import accountRepository from '../repositories/account.repository.js';

const authValidateRequest = async (req, res, next) => {
  try {
    // console.log("req.header----", req.headers.authorization);
    if (req.headers && req.headers.authorization) {
      const parts = req.headers.authorization.split(' ');
      // console.log("parts-----",parts);
      const unauthorizedError ='OK';
      if (parts.length === 2) {
        const scheme = parts[0];
        const token = parts[1];
        // console.log("token----",token);
        if (/^Bearer$/i.test(scheme)) {
          const decodedToken = jwt.verifyToken(token);
          console.log("decodedToken---", decodedToken);
          if (decodedToken) {

            const userToken = await accountRepository.findUserToken(
              token
            );
            if (userToken) {
              req.userToken = userToken;
              next();
            }
            else {
              const error = new Error('TOKEN_BAD_FORMAT');
              console.log("error--first--", error);
              error.status = unauthorizedError;

              res.status(401).json({
                success: false,
                message: 'SESSION_EXPIRE',
              });
              next(error);
            }


          } else {


            const error = new Error('TOKEN_BAD_FORMAT');
            console.log("error--sec--", error);
            error.status = unauthorizedError;
            res.status(401).json({
              success: false,
              message: 'UNAUTHORIZED_USER_ACCESS',
            });
            next(error);
          }
        } else {


          const error = new Error('TOKEN_BAD_FORMAT');
          console.log("error--sec--", error);
          error.status = unauthorizedError;
          res.status(401).json({
            success: false,
            message: 'UNAUTHORIZED_USER_ACCESS',
          });
          next(error);

        }
      } else {

        const error = new Error('TOKEN_BAD_FORMAT');
        console.log("error--sec--", error);
        error.status = unauthorizedError;
        res.status(401).json({
          success: false,
          message: 'UNAUTHORIZED_USER_ACCESS',
        });
        next(error);
      }
    } else {

      const error = new Error('TOKEN_BAD_FORMAT');
      console.log("error--sec--", error);
      error.status = unauthorizedError;
      res.status(401).json({
        success: false,
        message: 'UNAUTHORIZED_USER_ACCESS',
      });
      next(error);
    }
  } catch (error) {
    console.log("error---auth---", error);

    res.status(401).json({
      success: false,
      message: 'UNAUTHORIZED_USER_ACCESS',
    });
    next(error);
  }
};
export default authValidateRequest;
