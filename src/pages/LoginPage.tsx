import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, Typography, message } from 'antd';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

type LoginForm = {
  account: string;
  password: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);
  const loading = useAuthStore((state) => state.loading);
  const login = useAuthStore((state) => state.login);

  if (token) {
    return <Navigate to="/" replace />;
  }

  const onFinish = async (values: LoginForm) => {
    try {
      await login(values.account, values.password);
      message.success('登录成功');
      navigate('/');
    } catch (error) {
      message.error(error instanceof Error ? error.message : '登录失败');
    }
  };

  return (
    <main className="login-page">
      <section className="login-visual">
        <Typography.Title level={1}>梯控云管 v2</Typography.Title>
        <Typography.Paragraph>
          面向场所、电梯、IoT 设备影子和机器人通行的现代化运营后台。
        </Typography.Paragraph>
        <div className="login-signal-grid">
          <span>设备在线率 92%</span>
          <span>影子同步 38 次</span>
          <span>今日访客 126</span>
          <span>机器人调用 412</span>
        </div>
      </section>
      <Card className="login-card" title="演示登录">
        <Form<LoginForm>
          layout="vertical"
          initialValues={{ account: 'admin', password: '123456' }}
          onFinish={onFinish}
        >
          <Form.Item label="账号" name="account" rules={[{ required: true, message: '请输入账号' }]}>
            <Input prefix={<UserOutlined />} placeholder="admin / operator / auditor" />
          </Form.Item>
          <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="123456" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            进入系统
          </Button>
        </Form>
        <Typography.Paragraph className="login-help">
          演示账号：admin、operator、auditor。密码均为 123456。
        </Typography.Paragraph>
      </Card>
    </main>
  );
}
