import { DashboardConfig } from './types'

/**
 * Sample dashboard config matching the Hebrew KPI dashboard.
 * Users replace this JSON with their own config.
 * Each cube's `filters` array defines the WHERE clause on the flat table.
 */
export const sampleConfig: DashboardConfig = {
  sections: [
    {
      id: 'main',
      title: '',
      bgColor: '#e8e8e8',
      cubes: [
        { id: 'transferred_other', label: 'הועבר לגורם אחר', filters: [{ field: 'status', operator: '=', value: 'transferred' }], color: 'gray' },
        { id: 'pre_identified', label: 'טרם זוהו', filters: [{ field: 'status', operator: '=', value: 'pre_identified' }], color: 'green' },
        { id: 'cases_closed', label: 'תיקים שנסגרו', filters: [{ field: 'status', operator: '=', value: 'closed' }], color: 'gray' },
        { id: 'parts_identified', label: 'חלקים שזוהו', filters: [{ field: 'identified', operator: '=', value: true }], color: 'blue' },
        { id: 'identified', label: 'זוהו', filters: [{ field: 'status', operator: '=', value: 'identified' }], color: 'green' },
        { id: 'total_bags', label: 'סה"כ שקים', filters: [], color: 'gray' },
        { id: 'in_process', label: 'בתהליך זיהוי', filters: [{ field: 'status', operator: '=', value: 'in_process' }], color: 'blue' },
        { id: 'intake', label: 'קליטה ורישום', filters: [{ field: 'status', operator: '=', value: 'intake' }], color: 'gray' },
        { id: 'israeli_citizen', label: 'אזרחי ישראל', filters: [{ field: 'citizenship', operator: '=', value: 'israeli' }], color: 'green' },
        { id: 'transferred_other_body', label: 'הועבר לגורם אחר', filters: [{ field: 'body_status', operator: '=', value: 'transferred' }], color: 'blue' },
        { id: 'pre_arrival', label: 'טרם הגיעו', filters: [{ field: 'status', operator: '=', value: 'pre_arrival' }], color: 'gray' },
        { id: 'bags_collected', label: 'אוסף - שקים מאוסף', filters: [{ field: 'source', operator: '=', value: 'collection' }], color: 'gray' },
        { id: 'storage', label: 'אחסון במכולה', filters: [{ field: 'location', operator: '=', value: 'container' }], color: 'blue' },
        { id: 'burial_jewish', label: 'קבורה - ל. יהודי', filters: [{ field: 'burial_type', operator: '=', value: 'jewish' }], color: 'green' },
        { id: 'burial_other', label: 'קבורה - קבורה אחרת', filters: [{ field: 'burial_type', operator: '=', value: 'other' }], color: 'green' },
        { id: 'body_parts', label: 'חלקי גופות', filters: [{ field: 'type', operator: '=', value: 'body_part' }], color: 'gray' },
        { id: 'complete_bodies', label: 'גופות שלמות', filters: [{ field: 'type', operator: '=', value: 'complete_body' }], color: 'gray' },
        { id: 'move_requests', label: 'בקשות שינוע לאבו כביר', filters: [{ field: 'request_type', operator: '=', value: 'transport' }], color: 'orange' },
        { id: 'patients_hidden', label: 'מחלים מסתננים לשינוע לאבו "כ', filters: [{ field: 'hidden_patients', operator: '=', value: true }], color: 'orange' },
        { id: 'in_treatment', label: 'בטיפול באבו כביר', filters: [{ field: 'location', operator: '=', value: 'abu_kabir' }], color: 'gray' },
        { id: 'storage_for_burial', label: 'אחסון מסתננים לקבורה', filters: [{ field: 'storage_purpose', operator: '=', value: 'burial' }], color: 'orange' },
        { id: 'bags_unopened', label: 'שקים שסתננים לקבורה', filters: [{ field: 'bag_status', operator: '=', value: 'unopened' }], color: 'orange' },
        { id: 'cases_unopened', label: 'תיקי פלא שנפתחו', filters: [{ field: 'case_type', operator: '=', value: 'pla' }], color: 'gray' },
        { id: 'pending_withdrawal', label: 'ממתינים למשיכה מאבו כביר', filters: [{ field: 'status', operator: '=', value: 'pending_withdrawal' }], color: 'gray' },
        { id: 'trips_done', label: 'נסיעות שבוצעו', filters: [{ field: 'trip_status', operator: '=', value: 'done' }], color: 'gray' },
        { id: 'trips_active', label: 'נסיעות פעילות', filters: [{ field: 'trip_status', operator: '=', value: 'active' }], color: 'gray' },
        { id: 'trips_future', label: 'נסיעות עתידיות', filters: [{ field: 'trip_status', operator: '=', value: 'future' }], color: 'gray' },
      ],
    },
    {
      id: 'shura',
      title: 'שורה',
      bgColor: '#d0d0d0',
      cubes: [
        { id: 'shura_storage', label: 'אחסון במכולה', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'location', operator: '=', value: 'container' }], color: 'blue' },
        { id: 'shura_intake_release', label: 'נקלט באחסון ושחרור', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'status', operator: '=', value: 'stored' }], color: 'gray' },
        { id: 'shura_between_wings', label: 'בין אגפים', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'location', operator: '=', value: 'between_wings' }], color: 'red' },
        { id: 'shura_wing', label: 'אגף זיהוי', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'wing', operator: '=', value: 'identification' }], color: 'gray' },
        { id: 'shura_ct2', label: 'CT 2', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'station', operator: '=', value: 'ct2' }], color: 'blue' },
        { id: 'shura_ct1', label: 'CT 1', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'station', operator: '=', value: 'ct1' }], color: 'blue' },
        { id: 'shura_dental_wait', label: 'מקרר המתנה לשיניים', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'station', operator: '=', value: 'dental_wait' }], color: 'gray' },
        { id: 'shura_stay_fridge', label: 'מקרר השהייה', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'station', operator: '=', value: 'stay_fridge' }], color: 'gray' },
        { id: 'shura_stay_container', label: 'מכולת השהייה', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'station', operator: '=', value: 'stay_container' }], color: 'gray' },
        { id: 'shura_room5', label: 'חדר זיהוי 5', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'room', operator: '=', value: '5' }], color: 'blue' },
        { id: 'shura_room4', label: 'חדר זיהוי 4', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'room', operator: '=', value: '4' }], color: 'blue' },
        { id: 'shura_room3', label: 'חדר זיהוי 3', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'room', operator: '=', value: '3' }], color: 'blue' },
        { id: 'shura_room2', label: 'חדר זיהוי 2', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'room', operator: '=', value: '2' }], color: 'blue' },
        { id: 'shura_room1', label: 'חדר זיהוי 1', filters: [{ field: 'site', operator: '=', value: 'shura' }, { field: 'room', operator: '=', value: '1' }], color: 'blue' },
      ],
    },
    {
      id: 'tziporit',
      title: 'ציפורית',
      bgColor: '#f5d5c8',
      cubes: [
        { id: 'tzip_ct', label: 'מכולת CT', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'station', operator: '=', value: 'ct' }], color: 'blue' },
        { id: 'tzip_storage', label: 'אחסון במכולה', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'location', operator: '=', value: 'container' }], color: 'blue' },
        { id: 'tzip_wing', label: 'אגף זיהוי', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'wing', operator: '=', value: 'identification' }], color: 'gray' },
        { id: 'tzip_between', label: 'בין אגפים', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'location', operator: '=', value: 'between_wings' }], color: 'blue' },
        { id: 'tzip_permits', label: 'אגף אישורים', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'wing', operator: '=', value: 'permits' }], color: 'gray' },
        { id: 'tzip_room4', label: 'חדר זיהוי 4', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'room', operator: '=', value: '4' }], color: 'blue' },
        { id: 'tzip_room3', label: 'חדר זיהוי 3', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'room', operator: '=', value: '3' }], color: 'blue' },
        { id: 'tzip_room2', label: 'חדר זיהוי 2', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'room', operator: '=', value: '2' }], color: 'blue' },
        { id: 'tzip_room1', label: 'חדר זיהוי 1', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'room', operator: '=', value: '1' }], color: 'blue' },
        { id: 'tzip_wait1', label: 'חדר המתנה 1', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'room', operator: '=', value: 'wait1' }], color: 'gray' },
        { id: 'tzip_wait2', label: 'חדר המתנה 2', filters: [{ field: 'site', operator: '=', value: 'tziporit' }, { field: 'room', operator: '=', value: 'wait2' }], color: 'gray' },
      ],
    },
  ],
}
