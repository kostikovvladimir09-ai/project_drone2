from flask import Flask, render_template, request, redirect, url_for, flash

from flask_sqlalchemy import SQLAlchemy

from werkzeug.security import generate_password_hash, check_password_hash

import re


app = Flask(__name__)

app.config['SECRET_KEY'] = 'your-secret-key-here'

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///users.db'

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False


db = SQLAlchemy(app)


class User(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    email = db.Column(db.String(120), unique=True, nullable=False)

    username = db.Column(db.String(80), unique=True, nullable=False)

    password_hash = db.Column(db.String(120), nullable=False)


    def set_password(self, password):

        self.password_hash = generate_password_hash(password)


    def check_password(self, password):

        return check_password_hash(self.password_hash, password)


def is_valid_email(email):

    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'

    return re.match(pattern, email) is not None


@app.route('/')

def index():

    return redirect(url_for('register'))


@app.route('/register', methods=['GET', 'POST'])

def register():

    if request.method == 'POST':

        email = request.form['email']

        username = request.form['username']

        password = request.form['password']

        confirm_password = request.form['confirm_password']



        if not email or not username or not password:

            flash('Все поля обязательны для заполнения!')

            return render_template('register.html')


        if not is_valid_email(email):

            flash('Введите корректный email адрес!')

            return render_template('register.html')


        if password != confirm_password:

            flash('Пароли не совпадают!')

            return render_template('register.html')


        if len(password) < 6:

            flash('Пароль должен содержать минимум 6 символов!')

            return render_template('register.html')



        if User.query.filter_by(email=email).first():

            flash('Пользователь с таким email уже существует!')

            return render_template('register.html')


        if User.query.filter_by(username=username).first():

            flash('Пользователь с таким логином уже существует!')

            return render_template('register.html')



        new_user = User(email=email, username=username)

        new_user.set_password(password)


        try:

            db.session.add(new_user)

            db.session.commit()

            flash('Регистрация прошла успешно!')

            return redirect(url_for('login'))

        except:

            db.session.rollback()

            flash('Произошла ошибка при регистрации!')


    return render_template('register.html')


@app.route('/login', methods=['GET', 'POST'])

def login():

    if request.method == 'POST':

        username = request.form['username']

        password = request.form['password']


        user = User.query.filter_by(username=username).first()


        if user and user.check_password
