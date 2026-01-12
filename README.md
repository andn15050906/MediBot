---
# 📘 Hướng dẫn chạy Source Code
---

## AI Server

### Bước 1: Tạo và kích hoạt môi trường ảo

Di chuyển vào thư mục `ai-server` và thực hiện:

```bash
python -m venv myenv
```

Kích hoạt môi trường ảo:

- **Windows**

```bash
myenv\Scripts\activate
```

- **Linux / macOS**

```bash
source myenv/bin/activate
```

---

### Bước 2: Cài đặt thư viện

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

---

### Bước 3: Cấu hình biến môi trường

Tạo file `.env` dựa trên file mẫu:

```bash
cp env.example .env
```

Sau đó chỉnh sửa các giá trị trong `.env` nếu cần.

---

### Bước 4: Chạy AI Server

```bash
uvicorn server_ai_main:app --host 0.0.0.0 --port 8001
```

AI Server sẽ chạy tại:

```
http://localhost:8001
```

---

## Backend Server (BE)

### Bước 1: Cấu hình biến môi trường

Di chuyển vào thư mục `be`, tạo file `.env` dựa trên `env.example`.

Chỉnh sửa biến môi trường:

```env
SPOKE_AGENT_URL=http://localhost:8001/ws/query
```

---

### Bước 2: Cài đặt và chạy BE

```bash
npm install
npm run start
```

## Test Chatbot

- Sử dụng cú pháp **COMMAND** được định nghĩa trong file `.env` của thư mục `be`.
- Gửi request hỏi chatbot trong clan.
