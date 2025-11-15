// TextGenerator.jsx (기초 실습 - genai 적용 전)
import { useState } from "react";
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export default function TextGenerator() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("프롬프트를 입력해주세요.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult("");

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
          maxOutputTokens: 500,
          temperature: 0.7,
          topP: 0.9,
          topK: 40
        }
      });

      setResult(response.text);
    } catch (err) {
      console.error('Generation error:', err);
      setError(err.message || "텍스트 생성 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="text-generator">
      <h4>AI 텍스트 생성기</h4>
      <div className="generator-container">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="생성하고 싶은 텍스트의 프롬프트를 입력하세요..."
          rows={4}
          disabled={isLoading}
        />

        <button onClick={handleGenerate} disabled={isLoading || !prompt.trim()}>
          {isLoading ? "생성 중..." : "텍스트 생성"}
        </button>

        {error && (
          <div className="error-box">
            <p className="error">{error}</p>
          </div>
        )}

        {result && (
          <div className="result-box">
            <h5>생성 결과:</h5>
            <pre>{result}</pre>
          </div>
        )}

        <div
          className="info-box"
          style={{ marginTop: "1rem", fontSize: "0.9em" }}
        >
          <p>
            <strong>📝 실습 과제:</strong>
            <br />
            Context7을 이용해서 google/genai 라이브러리를 학습하고
            <br />
            텍스트 생성을 생성형 AI를 사용하도록 변경해보세요!
          </p>
        </div>
      </div>
    </div>
  );
}
