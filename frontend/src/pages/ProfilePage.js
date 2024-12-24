import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../contexts/AuthContext';
import '../styles/ProfilePage.css';
import {deleteUser, changePassword} from '../api/endpoints';

const ProfilePage = () => {
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const {logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("Пароли не совпадают!");
            return;
        }

        try {
            const response = await changePassword({
                old_password: passwordData.oldPassword,
                new_password: passwordData.newPassword,
            });

            if (response.status === 200) {
                alert('Пароль успешно изменён');
                setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
            } else {
                alert('Не удалось сменить пароль. Проверьте введённые данные.');
            }
        } catch (error) {
            console.error('Ошибка смены пароля:', error);
            alert('Не удалось сменить пароль. Проверьте введённые данные.');
        }
    };



    const handleDeleteAccount = async () => {
        try {
            await deleteUser();
            alert('Ваш аккаунт был удалён.');
            logout();
            navigate('/login');
        } catch (error) {
            console.error('Ошибка удаления аккаунта:', error);
            alert('Не удалось удалить аккаунт.');
        }
    };

    return (
        <div className="profile-page">
            <h2>Мой профиль</h2>
            <nav className="profile-nav">
                <button className="nav-button" onClick={() => navigate('/')}>
                    Вернуться на главную
                </button>
                <button className="nav-button" onClick={() => navigate('/my-publications')}>
                    Мои публикации
                </button>
                <button className="nav-button" onClick={() => navigate('/create-publication')}>
                    Создать публикацию
                </button>
                <button className="nav-button" onClick={handleDeleteAccount}>
                    Удалить аккаунт
                </button>
                <button className="nav-button" onClick={handleLogout}>
                    Выйти из аккаунта
                </button>
            </nav>
            <form onSubmit={handlePasswordSubmit} className="password-form">
                <h3>Сменить пароль</h3>
                <div className="form-group">
                    <label>Old password</label>
                    <input
                        type="password"
                        name="oldPassword"
                        value={passwordData.oldPassword}
                        onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>New password</label>
                    <input
                        type="password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Confirm password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                        required
                    />
                </div>
                <button type="submit" className="change-password-button">
                    Сменить пароль
                </button>
            </form>
        </div>
    );
};

export default ProfilePage;
