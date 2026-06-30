import UserModel from '../models/user.model.js';

export default class UserController {
  getRegister(req, res) {
    return res.render('registration', { errorMessage: null });
  }

  getLogin(req, res) {
    return res.render('login', { errorMessage: null });
  }

  newRegistration(req, res) {
    const isRegistered = UserModel.register(req.body);

    if (!isRegistered) {
      return res.render('registration', {
        errorMessage: 'This email is already registered.',
      });
    }

    return res.redirect('/login');
  }

  login(req, res) {
    const user = UserModel.verify(req.body);

    if (!user) {
      return res.render('login', {
        errorMessage: 'Invalid email or password.',
      });
    }

    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    return res.redirect('/');
  }

  logout(req, res) {
    req.session.destroy(() => {
      res.redirect('/login');
    });
  }
}
