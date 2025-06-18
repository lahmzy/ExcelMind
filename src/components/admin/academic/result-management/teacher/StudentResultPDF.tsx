import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import React from "react";

// This is a minimal PDF layout. You can expand it to match your UI.
const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 12,
    fontFamily: "Helvetica",
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 18,
    color: "#094989",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 16,
  },
  infoCol: {
    flex: 1,
    padding: 10,
    border: "1px solid #DBE5F0",
    borderRadius: 6,
    backgroundColor: "#F7FAFC",
  },
  infoLabel: {
    fontWeight: "bold",
    color: "#566676",
    fontSize: 11,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 12,
    marginBottom: 6,
    color: "#222",
  },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#094989",
    marginBottom: 8,
    marginTop: 12,
  },
  table: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#DBE5F0',
    marginBottom: 12,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableHeader: {
    backgroundColor: "#DBE5F0",
    fontWeight: "bold",
    fontSize: 12,
    color: "#094989",
    padding: 6,
    borderRight: "1px solid #DBE5F0",
  },
  tableCell: {
    fontSize: 11,
    padding: 6,
    borderRight: "1px solid #DBE5F0",
    borderBottom: "1px solid #DBE5F0",
    color: "#222",
  },
  lastCell: {
    borderRight: 0,
  },
});

export interface StudentResultPDFProps {
  studentInfo: any;
  resultSummary: any;
  subjectResults: any[];
  termLabel: string;
  attendanceRate: number;
}

const StudentResultPDF: React.FC<StudentResultPDFProps> = ({
  studentInfo,
  resultSummary,
  subjectResults,
  termLabel,
  attendanceRate,
}) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.header}>Result Sheet - {termLabel}</Text>
      {/* Info Section: Basic Info & Profile */}
      <View style={styles.infoRow}>
        <View style={styles.infoCol}>
          <Text style={styles.infoLabel}>Student Name</Text>
          <Text style={styles.infoValue}>
            {studentInfo?.firstName} {studentInfo?.lastName}
          </Text>
          <Text style={styles.infoLabel}>ID</Text>
          <Text style={styles.infoValue}>{studentInfo?.admissionNumber || studentInfo?.id}</Text>
          <Text style={styles.infoLabel}>Class</Text>
          <Text style={styles.infoValue}>{studentInfo?.className}</Text>
          <Text style={styles.infoLabel}>Attendance Rate</Text>
          <Text style={styles.infoValue}>{attendanceRate}%</Text>
        </View>
        <View style={styles.infoCol}>
          <Text style={styles.infoLabel}>Class Position</Text>
          <Text style={styles.infoValue}>{studentInfo?.classPosition || "-"}</Text>
          <Text style={styles.infoLabel}>Overall Score</Text>
          <Text style={styles.infoValue}>{resultSummary?.overallScore || "-"}</Text>
          <Text style={styles.infoLabel}>Grade</Text>
          <Text style={styles.infoValue}>{resultSummary?.grade || "-"}</Text>
          <Text style={styles.infoLabel}>Class Verdict</Text>
          <Text style={styles.infoValue}>{resultSummary?.classVerdict || "-"}</Text>
        </View>
      </View>

      {/* Subjects Table */}
      <Text style={styles.sectionTitle}>Subjects</Text>
      <View style={styles.table}>
        <View style={styles.tableRow}>
          <Text style={[styles.tableHeader, { flex: 2 }]}>Subject</Text>
          <Text style={styles.tableHeader}>CA</Text>
          <Text style={styles.tableHeader}>Exam</Text>
          <Text style={styles.tableHeader}>Total</Text>
          <Text style={[styles.tableHeader, styles.lastCell]}>Grade</Text>
        </View>
        {subjectResults?.map((subj, idx) => (
          <View key={idx} style={styles.tableRow}>
            <Text style={[styles.tableCell, { flex: 2 }]}>{subj.subject}</Text>
            <Text style={styles.tableCell}>{subj.ca}</Text>
            <Text style={styles.tableCell}>{subj.exam}</Text>
            <Text style={styles.tableCell}>{subj.total}</Text>
            <Text style={[styles.tableCell, styles.lastCell]}>{subj.grade}</Text>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

export default StudentResultPDF;
