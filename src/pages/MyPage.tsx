import { Link } from 'react-router-dom'

export default function MyPage() {
  const user = {
    name: '홍길동',
    email: 'example@email.com',
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

        <h1 className="text-2xl font-bold text-gray-900 mb-1">마이페이지</h1>
        <p className="text-sm text-gray-400 mb-8">내 계정 정보</p>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center text-white text-xl font-bold">
            {user.name[0]}
          </div>
          <div>
            <p className="text-base font-semibold text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-400">{user.email}</p>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          <div className="rounded-xl bg-gray-50 px-4 py-3">
            <p className="text-xs text-gray-400 mb-1">이름</p>
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
          </div>
          <div className="rounded-xl bg-gray-50 px-4 py-3">
            <p className="text-xs text-gray-400 mb-1">이메일</p>
            <p className="text-sm font-medium text-gray-900">{user.email}</p>
          </div>
        </div>

        <button className="w-full h-11 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 transition hover:bg-gray-50">
          로그아웃
        </button>

        <p className="mt-4 text-center text-sm text-gray-400">
          <Link to="/login" className="hover:underline">← 로그인으로 돌아가기</Link>
        </p>
      </div>
    </div>
  )
}
