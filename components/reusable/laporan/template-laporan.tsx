import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
} from "@react-pdf/renderer";

interface SimpleColumn<T> {
  header: string;
  accessor: (row: T) => string | number;
};

interface templateLaporanProps<T>{
    title:string,
    jenis_laporan:string,
    tanggal_awal:string,
    tanggal_akhir:string,
    columns: SimpleColumn<T>[],
    data:T[]

}

// Create styles
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
    backgroundColor: "#ffffff",
  },
  headerTitle:{
    display:"flex",
    alignItems:"center",
    marginBottom:10
  },
  title:{
    fontSize:20,
  },
  description:{
    marginBottom:10
  },
  table: {
    display: "flex",
    width: "100%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#d3d3d3",
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableCellHeader: {
    backgroundColor: "#f0f0f0",
    padding: 5,
    fontWeight: "bold",
    borderWidth: 1,
    borderColor: "#d3d3d3",
    flex: 1,
  },
  tableCell: {
    padding: 5,
    borderWidth: 1,
    borderColor: "#d3d3d3",
    flex: 1,
  },

});

// Create Document Component
export const TemplateLaporan = <T,>({ 
    title,
    tanggal_akhir,
    tanggal_awal,
    jenis_laporan,
    columns,
    data
}:templateLaporanProps<T>) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* header */}
      <View style={styles.headerTitle}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.description}>
        <Text>Tgl Cetak Laporan : {String(new Date().toLocaleDateString)}</Text>
        <Text>Jenis Laporan : {jenis_laporan}</Text>
        <Text>Rentang Waktu Laporan : {tanggal_awal} - {tanggal_akhir}</Text>
      </View>
      {/* Table */}
      <View style={styles.table}>
        {/* Header Row */}
        <View style={styles.tableRow}>
          {columns.map((col, idx) => (
            <Text key={idx} style={styles.tableCellHeader}>
              {col.header}
            </Text>
          ))}
        </View>

        {/* Data Rows */}
        {data.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.tableRow}>
            {columns.map((col, colIndex) => (
              <Text key={colIndex} style={styles.tableCell}>
                {String(col.accessor(row))}
              </Text>
            ))}
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

