// ProfileForm.jsx (React 19)
import { useFormState, useFormStatus } from "react-dom";
import { submitForm } from "./api";

// 1. 폼 제출 로직을 처리하는 action 함수를 정의합니다.
async function updateProfile(prevState, formData) {
  const name = formData.get("name");
  try {
    await submitForm(name);
    // 2. 성공 시, 결과 상태를 반환합니다.
    return { success: true, submittedName: name, error: null };
  } catch (err) {
    // 3. 실패 시, 에러 상태를 반환합니다.
    return { success: false, submittedName: "", error: err.message };
  }
}

// 4. 폼 제출 버튼 컴포넌트를 분리하여 useFormStatus를 사용합니다.
function SubmitButton() {
  const { pending } = useFormStatus(); // 5. 폼 제출 상태를 자동으로 추적합니다.
  return (
    <button
      type="submit"
      disabled={pending}
      data-testid="profile-submit-button"
      aria-busy={pending}
    >
      {pending ? "저장 중..." : "저장"}
    </button>
  );
}

export default function ProfileForm() {
  // 6. useFormState를 사용하여 폼 상태를 통합 관리합니다.
  const [state, formAction] = useFormState(updateProfile, {
    success: false,
    submittedName: "",
    error: null,
  });

  return (
    // 7. form의 action 속성에 formAction을 전달합니다.
    <form action={formAction} data-testid="profile-form">
      <h4>프로필 업데이트</h4>
      <input
        type="text"
        name="name" // 8. name 속성을 추가하여 formData로 접근 가능하게 합니다.
        placeholder="이름 입력"
        data-testid="profile-name-input"
        aria-label="이름 입력"
        // 9. React 19에서는 action이 자동으로 input을 리셋해줄 수 있습니다.
        // (단, 이 예제에서는 성공 메시지를 위해 상태를 유지합니다.)
      />
      <SubmitButton />
      {state.error && (
        <p className="error" data-testid="profile-error-message" role="alert">
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          className="success"
          data-testid="profile-success-message"
          role="status"
        >
          ✓ {state.submittedName}님의 프로필이 업데이트되었습니다!
        </p>
      )}
    </form>
  );
}

