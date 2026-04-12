"use client";

import React, { useState } from "react";
import {
  AppShell,
  PageHeader,
  ServiceCard,
  PrimaryButton,
  TextInput,
} from "components/argos-service-ui";

export default function Home() {
  // State for showing analysis result and retry status
  const [failureReason, setFailureReason] = useState<string | null>(null);
  const [timestamp, setTimestamp] = useState<string | null>(null);
  const [taskId, setTaskId] = useState<string>("");
  const [retryStatus, setRetryStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Simulated API calls (placeholders)
  async function analyzeFailure(taskId: string) {
    // Simulate fetching failure log for the task
    // In real app, call API endpoint here
    if (!taskId) {
      throw new Error("유효한 테스크 ID를 입력하세요.");
    }
    // Dummy data for demonstration
    return {
      failureReason: "네트워크 연결 오류",
      timestamp: new Date().toISOString(),
    };
  }

  async function retryTask(taskId: string) {
    // Simulate retrying the task
    if (!taskId) {
      throw new Error("유효한 테스크 ID를 입력하세요.");
    }
    // Dummy response
    return "재시도가 성공적으로 완료되었습니다.";
  }

  // Handlers
  async function handleAnalyze() {
    setError(null);
    setFailureReason(null);
    setTimestamp(null);
    setRetryStatus(null);
    try {
      const result = await analyzeFailure(taskId);
      setFailureReason(result.failureReason);
      setTimestamp(result.timestamp);
    } catch (e: any) {
      setError(e.message || "테스크 실패 원인 분석 중 오류가 발생했습니다.");
    }
  }

  async function handleRetry() {
    setError(null);
    setRetryStatus(null);
    try {
      const result = await retryTask(taskId);
      setRetryStatus(result);
    } catch (e: any) {
      setError(e.message || "테스크 재시도 중 오류가 발생했습니다.");
    }
  }

  return (
    <AppShell>
      <PageHeader
        title="테스크 실패 원인 분석 및 재시도"
        description="테스크 실패 원인을 분석하고, 분석 결과를 바탕으로 재시도할 수 있습니다."
      />
      <ServiceCard>
        <TextInput
          label="테스크 ID"
          placeholder="실패한 테스크의 ID를 입력하세요"
          value={taskId}
          onChange={(e) => setTaskId(e.target.value)}
          autoFocus
        />
        <PrimaryButton onClick={handleAnalyze} style={{ marginTop: 12 }}>
          실패 원인 분석
        </PrimaryButton>

        {error && (
          <p
            role="alert"
            style={{ color: "var(--danger)", marginTop: 12, fontWeight: "bold" }}
          >
            {error}
          </p>
        )}

        {failureReason && (
          <section style={{ marginTop: 20 }}>
            <h2>분석 결과</h2>
            <p>
              <strong>실패 원인:</strong> {failureReason}
            </p>
            <p>
              <strong>발생 시각:</strong>{" "}
              {new Date(timestamp || "").toLocaleString()}
            </p>
            <PrimaryButton onClick={handleRetry} style={{ marginTop: 12 }}>
              테스크 재시도
            </PrimaryButton>
          </section>
        )}

        {retryStatus && (
          <p
            role="status"
            style={{ color: "var(--success)", marginTop: 12, fontWeight: "bold" }}
          >
            {retryStatus}
          </p>
        )}
      </ServiceCard>
    </AppShell>
  );
}