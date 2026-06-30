import { body, validationResult } from 'express-validator';

export const validateRequest = async (req, res, next) => {
  const rules = [
    body('name').trim().notEmpty().withMessage('Name is required.'),
    body('desc')
      .trim()
      .notEmpty()
      .withMessage('Description is required.'),
    body('price')
      .isFloat({ gt: 0 })
      .withMessage('Price should be a positive number.'),
    body('imageUrl').custom((value, { req }) => {
      if (!req.file) {
        throw new Error('Product image is required.');
      }

      return true;
    }),
  ];

  await Promise.all(rules.map((rule) => rule.run(req)));

  const validationErrors = validationResult(req);

  if (!validationErrors.isEmpty()) {
    return res.render('new-product', {
      errorMessage: validationErrors.array()[0].msg,
    });
  }

  return next();
};
