var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var testRouter = require('./routes/test');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var kayttajatRouter = require('./routes/kayttajat');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// Middleware-funktio
app.use(function(req, res, next) {
  console.log('The common middleware called');
  next();
});
app.get('/example', function(request, response) {
  response.send('I am example');
  console.log('I am example');
});
app.get('/example/:name', function(request, response) {
  response.send('Hei ' + request.params.name);
});
// GET-metodi kahdella parametrilla
app.get('/example2/:firstName/:lastName', function(request, response) {
  response.send('Hello ' + request.params.firstName + ' ' + request.params.lastName);
});
// POST-metodi
app.post('/', function(request, response) {
  response.send(request.body);
  console.log(request.body);
});
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/test', testRouter);
app.use('/api/kayttajat', kayttajatRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
