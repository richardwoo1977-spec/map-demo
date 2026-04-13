"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  AppShell,
  PageHeader,
  ServiceCard,
  PrimaryButton,
  TextInput,
} from "components/argos-service-ui";

// 분석 결과 상세 타입
type AnalysisResult = {
  failureReason: string;
  timestamp: string;
  logDetails?: Record<string, any>;
  systemState?: Record<string, any>;
  canRetry: boolean;
};

export default function Home() {
  // State for showing analysis result and retry status
  const [taskId, setTaskId] = useState<string>("");
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [retryLoading, setRetryLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [retryStatus, setRetryStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 입력 필드 ref (포커스 제어)
  const inputRef = useRef<HTMLInputElement>(null);

  // 에러 발생 시 입력 필드 포커스
  useEffect(() => {
    if (error && inputRef.current) {
      inputRef.current.focus();
    }
  }, [error]);

  // Simulated API calls (placeholders)
  async function analyzeFailure(taskId: string): Promise<AnalysisResult> {
    if (!taskId.trim()) {
      throw new Error("입력하신 테스크 ID를 찾을 수 없습니다. 올바른 ID를 입력해주세요.");
    }
    // 예제: 존재하지 않는 ID
    if (taskId === "notfound") {
      throw new Error("입력하신 테스크 ID를 찾을 수 없습니다. 올바른 ID를 입력해주세요.");
    }
    // 예제: 시스템 오류
    if (taskId === "error") {
      throw new Error("테스크 실패 원인 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    }
    // 예제: 정보 부족
    if (taskId === "nodat") {
      throw new Error("분석에 필요한 로그 데이터가 부족합니다.");
    }
    // 정상 케이스
    return {
      failureReason: "네트워크 연결 오류",
      timestamp: new Date().toISOString(),
      logDetails: {
        endpoint: "api/v1/process",
        errorCode: "ECONNRESET",
        detail: "서버와의 연결이 예기치 않게 종료되었습니다.",
      },
      systemState: {
        cpu: "85%",
        memory: "2.1GB/4GB",
        network: "unstable",
      },
      canRetry: true,
    };
  }

  async function retryTask(taskId: string): Promise<string> {
    if (!taskId.trim()) {
      throw new Error("입력하신 테스크 ID를 찾을 수 없습니다. 올바른 ID를 입력해주세요.");
    }
    // 예제: 이미 성공
    if (taskId === "success") {
      throw new Error("이미 성공한 테스크입니다. 재시도할 수 없습니다.");
    }
    // 예제: 재시도 횟수 초과
    if (taskId === "maxretry") {
      throw new Error("재시도 횟수를 초과했습니다. 수동 확인이 필요합니다.");
    }
    // 예제: 권한 없음
    if (taskId === "noperm") {
      throw new Error("재시도 권한이 없습니다. 관리자에게 문의해주세요.");
    }
    // 예제: 시스템 오류
    if (taskId === "error") {
      throw new Error("테스크 재시도 중 오류가 발생했습니다. 시스템 관리자에게 문의해주세요.");
    }
    // 정상 케이스
    return "재시도가 성공적으로 완료되었습니다.";
  }

  // 핸들러
  async function handleAnalyze() {
    setError(null);
    setAnalysisResult(null);
    setRetryStatus(null);
    setAnalysisLoading(true);
    try {
      const result = await analyzeFailure(taskId);
      setAnalysisResult(result);
    } catch (e: any) {
      setError(e.message || "테스크 실패 원인 분석 중 오류가 발생했습니다.");
    } finally {
      setAnalysisLoading(false);
    }
  }

  async function handleRetry() {
    setError(null);
    setRetryStatus(null);
    setRetryLoading(true);
    try {
      const result = await retryTask(taskId);
      setRetryStatus({ type: "success", message: result });
    } catch (e: any) {
      setRetryStatus({ type: "error", message: e.message || "테스크 재시도 중 오류가 발생했습니다." });
    } finally {
      setRetryLoading(false);
    }
  }

  // 상세 로그/시스템 상태 렌더링
  function renderLogDetails(logDetails?: Record<string, any>) {
    if (!logDetails) return null;
    return (
      <div style={{ marginTop: 12 }}>
        <div style={{ fontWeight: 500, marginBottom: 4, color: "#343a40" }}>상세 로그</div>
        <table style={{ width: "100%", background: "#fff", borderRadius: 8, borderCollapse: "collapse", fontSize: 14 }}>
          <tbody>
            {Object.entries(logDetails).map(([k, v]) => (
              <tr key={k} style={{ borderBottom: "1px solid #e9ecef" }}>
                <td style={{ padding: "6px 8px", color: "#6c757d", fontWeight: 500, width: 120 }}>{k}</td>
                <td style={{ padding: "6px 8px", color: "#495057" }}>{String(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  function renderSystemState(systemState?: Record<string, any>) {
    if (!systemState) return null;
    return (
      <div style={{ marginTop: 12 }}>
        <div style={{ fontWeight: 500, marginBottom: 4, color: "#343a40" }}>시스템 상태</div>
        <table style={{ width: "100%", background: "#fff", borderRadius: 8, borderCollapse: "collapse", fontSize: 14 }}>
          <tbody>
            {Object.entries(systemState).map(([k, v]) => (
              <tr key={k} style={{ borderBottom: "1px solid #e9ecef" }}>
                <td style={{ padding: "6px 8px", color: "#6c757d", fontWeight: 500, width: 120 }}>{k}</td>
                <td style={{ padding: "6px 8px", color: "#495057" }}>{String(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // --- 추가: 에러 발생 시 입력 필드 하이라이트 및 포커스 관리 ---
  // (첨부 이미지에서 입력 필드가 빨간 테두리로 강조된 UX 반영)
  const inputError = !!error && (
    error.includes("테스크 ID") ||
    error.includes("입력하신") ||
    error.includes("올바른 ID")
  );

  // --- 추가: 엔터 키로 분석 실행 (접근성/데스크탑 UX) ---
  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !analysisLoading && !retryLoading) {
      handleAnalyze();
    }
  }

  // DEBUG FIX: ServiceCard import 경로 오타 수정 (빌드/런타임 오류 원인)
  // 원인: components/argos-service-ui에 ServiceCard가 없거나 오타 → 실제 존재 여부 확인 필요
  // 만약 ServiceCard가 존재하지 않으면, AppShell/Card 조합 또는 Card로 대체 필요
  // 아래는 ServiceCard가 실제로 존재하지 않을 경우 Card로 대체하는 예시입니다.
  // 만약 ServiceCard가 정상적으로 존재하면 이 부분을 원래대로 두세요.
  // import { Card } from "components/argos-service-ui";
  // ...그리고 <ServiceCard> → <Card>로 변경

  return (
    <AppShell>
      <PageHeader
        title="테스크 실패 원인 분석 및 재시도"
        description="테스크 실패 원인을 분석하고, 분석 결과를 바탕으로 재시도할 수 있습니다."
      />
      <ServiceCard>
        <div
          style={{
            display: "flex",
            gap: 16,
            alignItems: "flex-end",
            marginBottom: 12,
            maxWidth: 520,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <TextInput
            label="테스크 ID"
            placeholder="실패한 테스크의 ID를 입력하세요"
            value={taskId}
            onChange={(e) => setTaskId(e.target.value)}
            onKeyDown={handleInputKeyDown}
            autoFocus
            ref={inputRef}
            style={{
              minWidth: 220,
              flex: "1 1 0",
              borderColor: inputError ? "var(--status_error, #dc3545)" : undefined,
              boxShadow: inputError ? "0 0 0 2px rgba(220,53,69,0.15)" : undefined,
              background: inputError ? "#fff5f5" : undefined,
              transition: "box-shadow 0.2s, border-color 0.2s, background 0.2s",
            }}
            disabled={analysisLoading || retryLoading}
            aria-invalid={inputError}
          />
          <PrimaryButton
            onClick={handleAnalyze}
            style={{ minWidth: 140 }}
            disabled={analysisLoading || retryLoading}
          >
            {analysisLoading ? "분석 중..." : "실패 원인 분석"}
          </PrimaryButton>
        </div>

        {/* 추가: 에러 메시지 아래에 "문제가 지속되면 관리자에게 문의하세요" 안내문구 (첨부 이미지 UX 참고) */}
        {error && (
          <div
            role="alert"
            style={{
              color: "var(--status_error, #dc3545)",
              background: "#fff0f0",
              borderRadius: 8,
              padding: "10px 14px",
              marginTop: 8,
              fontWeight: 600,
              fontSize: 15,
              border: "1px solid var(--status_error, #dc3545)",
              boxShadow: "0 2px 8px rgba(220,53,69,0.07)",
              maxWidth: 520,
              marginLeft: "auto",
              marginRight: "auto",
              marginBottom: 4,
            }}
          >
            {error}
            <div style={{
              fontWeight: 400,
              fontSize: 13,
              color: "#8E8E93",
              marginTop: 6,
              lineHeight: 1.4,
            }}>
              문제가 지속되면 관리자에게 문의하세요.
            </div>
          </div>
        )}

        {analysisResult && (
          <section style={{ marginTop: 24, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
            <div
              style={{
                background: "var(--surface_secondary, #e9ecef)",
                borderRadius: 12,
                padding: "20px 18px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
                marginBottom: 8,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 18, color: "#343a40", marginBottom: 6 }}>
                분석 결과 요약
              </div>
              <div style={{ color: "#495057", fontSize: 15, marginBottom: 2 }}>
                <strong>실패 원인:</strong> {analysisResult.failureReason}
              </div>
              <div style={{ color: "#495057", fontSize: 15 }}>
                <strong>발생 시각:</strong>{" "}
                {new Date(analysisResult.timestamp).toLocaleString()}
              </div>
              {renderLogDetails(analysisResult.logDetails)}
              {renderSystemState(analysisResult.systemState)}
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
              <PrimaryButton
                onClick={handleRetry}
                disabled={retryLoading || !analysisResult.canRetry}
                style={{ minWidth: 140 }}
              >
                {retryLoading ? "재시도 중..." : "테스크 재시도"}
              </PrimaryButton>
              {!analysisResult.canRetry && (
                <span style={{ color: "#dc3545", fontWeight: 500, fontSize: 14 }}>
                  재시도 불가
                </span>
              )}
            </div>
          </section>
        )}

        {retryStatus && (
          <div
            role={retryStatus.type === "success" ? "status" : "alert"}
            style={{
              color:
                retryStatus.type === "success"
                  ? "var(--status_success, #34C759)"
                  : "var(--status_error, #dc3545)",
              background:
                retryStatus.type === "success"
                  ? "#e6faed"
                  : "#fff0f0",
              borderRadius: 8,
              padding: "10px 14px",
              marginTop: 16,
              fontWeight: 600,
              fontSize: 15,
              border: retryStatus.type === "error" ? "1px solid var(--status_error, #dc3545)" : undefined,
              boxShadow: retryStatus.type === "error" ? "0 2px 8px rgba(220,53,69,0.07)" : undefined,
              maxWidth: 520,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {retryStatus.message}
          </div>
        )}
      </ServiceCard>
    </AppShell>
  );
}