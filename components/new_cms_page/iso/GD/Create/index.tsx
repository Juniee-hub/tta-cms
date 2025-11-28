'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { GD } from '@/lib/data/iso/dropdown';
import { ISO } from '@/constants/routes';
import BottomSection from './BottomSection';
import MemberSearchModalContent from './MemberSearchModalContent';
import { insertGD, InsertGDParams } from '../api';
import { useExpertCommitteeListQuery, ExpertCommitteeItem } from '../../SpecializedCommittee/api';
import { useWGListQuery, WGItem } from '../../SpecializedCommittee/api';

interface DropdownItemType {
  committee_type: string;
  specialized_committee_type: string;
  specialized_committee_id: string; // 전문위원회 ID 저장
  wg: string;
  wg_id: string; // WG ID 저장
  stakeholderType: string;
}

interface MemberInfo {
  loginId: string;
  gdName: string;
  gdContact: string;
  gdRepMail: string;
  gdDepartmentKor: string;
  gdJobPosition: string;
  tbExpCmtRefArr: string;
  cmtTypeArr: string;
  cmtNameArr: string;
  teamFieldName: string;
}

interface FormData {
  lastName: string;
  firstName: string;
  titleName: string;
  affiliationName: string;
  registrationReason: string;
  applicationReason: string;
  longTermPlan: string;
}

const GDCreate = () => {
  const router = useRouter();
  const [isMemberSearchModalOpen, setIsMemberSearchModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [selectedMember, setSelectedMember] = useState<MemberInfo | null>(null);
  const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
    committee_type: '선택',
    specialized_committee_type: '선택',
    specialized_committee_id: '',
    wg: '선택',
    wg_id: '',
    stakeholderType: '선택',
  });
  const [formData, setFormData] = useState<FormData>({
    lastName: '',
    firstName: '',
    titleName: '',
    affiliationName: '',
    registrationReason: '',
    applicationReason: '',
    longTermPlan: '',
  });

  const formRef = useRef<HTMLFormElement>(null);

  // 위원회 구분에 따른 API 파라미터 변환 (JTC1 → A, ISO → B, IEC → C)
  const committeeTypeToApiValue: Record<string, string> = {
    'JTC1': 'A',
    'ISO': 'B',
    'IEC': 'C',
  };

  // 전문위원회 목록 조회
  const { data: committeeData, isLoading: isLoadingCommittee } = useExpertCommitteeListQuery({
    tabPos3: committeeTypeToApiValue[dropdownItems.committee_type] || 'A',
    page: 0,
    size: 100,
    sort: 'regDate,desc',
  }, dropdownItems.committee_type !== '선택');

  // WG 목록 조회 (전문위원회가 선택된 경우에만)
  const { data: wgData, isLoading: isLoadingWG } = useWGListQuery({
    no: dropdownItems.specialized_committee_id || '0',
    status: 'Y', // Y:ON, N:OFF, null:전체
    page: 0,
    size: 100,
    sort: 'regDate,desc',
  }, dropdownItems.specialized_committee_id !== '' && dropdownItems.specialized_committee_id !== '0');

  // 디버깅: 데이터 로드 상태 확인
  useEffect(() => {
    console.log('🔍 [GD Create] 상태 확인:', {
      committee_type: dropdownItems.committee_type,
      specialized_committee_id: dropdownItems.specialized_committee_id,
      committeeData: {
        isLoading: isLoadingCommittee,
        contentCount: committeeData?.content?.length || 0,
        items: committeeData?.content?.slice(0, 3).map((item) => ({
          no: item.no,
          cmtName: item.cmtName,
        })),
      },
      wgData: {
        isLoading: isLoadingWG,
        contentCount: wgData?.content?.length || 0,
        items: wgData?.content?.slice(0, 3).map((item) => ({
          no: item.no,
          wgName: item.wgName,
        })),
      },
    });
  }, [dropdownItems, committeeData, wgData, isLoadingCommittee, isLoadingWG]);

  const handleInputChange = (name: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMemberSelect = (member: MemberInfo) => {
    setSelectedMember(member);
    setMemberName(member.gdName);
  };

  const labelHandler = (key: keyof DropdownItemType, label: string) => {
    return dropdownItems[key] === '선택' ? label : dropdownItems[key];
  };

  // 전문위원회 드롭다운 아이템 생성
  const committeeDropdownItems = committeeData?.content?.map((item: ExpertCommitteeItem) => ({
    id: item.no.toString(),
    label: item.cmtName,
  })) || [];

  // WG 드롭다운 아이템 생성
  const wgDropdownItems = wgData?.content?.map((item: WGItem) => ({
    id: item.no.toString(),
    label: item.wgName,
  })) || [];

  // 위원회 구분 변환 (JTC1 → A, ISO → B, IEC → C)
  const convertCommitteeType = (type: string): string => {
    const mapping: Record<string, string> = { JTC1: 'A', ISO: 'B', IEC: 'C' };
    return mapping[type] || '';
  };

  // 호칭 변환
  const convertTitle = (title: string): string => {
    const mapping: Record<string, string> = {
      Mr: 'A',
      'Mr.': 'A',
      Ms: 'B',
      'Ms.': 'B',
      Dr: 'C',
      'Dr.': 'C',
      Prof: 'D',
      'Prof.': 'D',
    };
    return mapping[title] || mapping[title.trim()] || '';
  };

  // 이해관계자 코드 변환 (첫 글자)
  const convertStakeholderType = (type: string): string => type.charAt(0);

  const handleSubmit = async () => {
    try {
      // 필수 항목 검증
      if (!selectedMember) {
        alert('회원을 검색하여 선택해주세요.');
        return;
      }

      if (!formData.lastName || !formData.firstName || !formData.titleName) {
        alert('영문이름을 모두 입력해주세요.');
        return;
      }

      if (dropdownItems.committee_type === '선택') {
        alert('위원회 구분을 선택해주세요.');
        return;
      }

      if (dropdownItems.specialized_committee_type === '선택' || !dropdownItems.specialized_committee_id) {
        alert('소속위원회를 선택해주세요.');
        return;
      }

      if (dropdownItems.wg === '선택' || !dropdownItems.wg_id) {
        alert('WG를 선택해주세요.');
        return;
      }

      if (dropdownItems.stakeholderType === '선택') {
        alert('이해관계자분류를 선택해주세요.');
        return;
      }

      if (
        !formData.affiliationName ||
        !formData.registrationReason ||
        !formData.applicationReason ||
        !formData.longTermPlan
      ) {
        alert('모든 필수 항목을 입력해주세요.');
        return;
      }

      const confirmed = window.confirm('GD 임명 하시겠습니까?');
      if (!confirmed) return;

      setIsSubmitting(true);

      const params: InsertGDParams = {
        status: 'N', // 미승인(등록)
        memberType: 'G', // GD회원
        loginId: selectedMember.loginId,
        tbExpCmtRefArr: selectedMember.tbExpCmtRefArr,
        gdId: selectedMember.loginId,
        gdName: selectedMember.gdName,
        gdContact: selectedMember.gdContact,
        gdRepMail: selectedMember.gdRepMail,
        gdDepartmentKor: selectedMember.gdDepartmentKor,
        gdDepartmentEng: formData.affiliationName,
        gdJobPosition: selectedMember.gdJobPosition,
        gdCall: convertTitle(formData.titleName),
        gdInterest: convertStakeholderType(dropdownItems.stakeholderType),
        gdCmtType: convertCommitteeType(dropdownItems.committee_type),
        gdTbExpCmtRef: dropdownItems.specialized_committee_id, // 전문위원회 ID 값 전달
        gdTbExpCmtWgRef: dropdownItems.wg_id, // WG ID 값 전달
        contents1: formData.registrationReason,
        contents2: formData.applicationReason,
        contents3: formData.longTermPlan,
        userId: 'admin01', // TODO: 로그인한 사용자 ID로 변경
      };

      console.log('📤 [GD 등록] 요청 파라미터:', params);
      console.log('📤 [GD 등록] API 엔드포인트:', '/api/iso/gdManagement/InsertGD');

      const response = await insertGD(params);

      console.log('📥 [GD 등록] 응답:', response);

      if (!response) {
        alert('서버 응답을 받지 못했습니다. 다시 시도해주세요.');
        return;
      }

      const resultMsg = response?.result?.resultMsg || '';
      const isSuccess =
        response.status === 200 &&
        resultMsg.includes('성공') &&
        !resultMsg.includes('실패');

      if (isSuccess) {
        alert(resultMsg || 'GD 등록이 성공적으로 완료되었습니다.');
        router.push(ISO.GD);
      } else {
        alert(resultMsg || 'GD 등록에 실패했습니다.');
      }
    } catch (error: any) {
      let errorMessage = 'GD 등록 중 오류가 발생했습니다.';
      if (error?.response?.data?.result?.resultMsg) {
        errorMessage = error.response.data.result.resultMsg;
      } else if (error?.message) {
        errorMessage += ' (' + error.message + ')';
      }
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="m-5 h-auto flex-1 rounded-[10px] bg-white p-[20px_20px_40px_20px]">
      <Title>GD 관리</Title>
      <h3 className="mt-5 text-[15px] text-[#58616A]">
        * ISOSEC JTC1에 등록된 위원을 기반으로 검색합니다.
      </h3>

      <form
        ref={formRef}
        className="mt-[10px] flex flex-wrap border-t border-[#052561] text-[15px]"
      >
        <FormField label="회원명">
          <Input
            name="Name"
            placeholder="검색어를 입력해주세요."
            className="w-[520px]"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
          />
          <Button
            width="w-[86px]"
            variant="navy"
            fontWeight="bold"
            className="ml-[10px]"
            onClick={() => setIsMemberSearchModalOpen(true)}
            type="button"
          >
            검색
          </Button>
        </FormField>

        <FormField label="영문이름" isRequired>
          <div className="flex gap-[10px]">
            <Input
              name="lastName"
              placeholder="성"
              className="w-[254px]"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
            />
            <Input
              name="firstName"
              placeholder="이름"
              className="w-[254px]"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
            />
            <Input
              name="titleName"
              placeholder="호칭(Mr, Ms, Dr, Prof.)"
              className="w-[254px]"
              value={formData.titleName}
              onChange={(e) => handleInputChange('titleName', e.target.value)}
            />
          </div>
        </FormField>

        <FormField label="위원회 구분" isRequired>
          <Dropdown
            label={labelHandler('committee_type', '위원회 구분')}
            items={GD.COMMITTEE_TYPE.slice(1)}
            currentValue={dropdownItems.committee_type}
            onChangeValue={(value) =>
              setDropdownItems({
                ...dropdownItems,
                committee_type: value,
                specialized_committee_type: '선택', // 위원회 구분 변경 시 하위 항목 초기화
                specialized_committee_id: '',
                wg: '선택',
                wg_id: '',
              })
            }
            width="w-[520px]"
          />
        </FormField>

        <FormField label="소속위원회" isRequired>
          <Dropdown
            label={labelHandler('specialized_committee_type', '전문위원회')}
            items={committeeDropdownItems.map((item) => item.label)}
            currentValue={dropdownItems.specialized_committee_type}
            onChangeValue={(value) => {
              const selected = committeeDropdownItems.find((item) => item.label === value);
              setDropdownItems({
                ...dropdownItems,
                specialized_committee_type: value,
                specialized_committee_id: selected?.id || '',
                wg: '선택', // 전문위원회 변경 시 WG 초기화
                wg_id: '',
              });
            }}
            width="w-[520px]"
          />
        </FormField>

        <FormField label="WG" isRequired>
          <Dropdown
            label={labelHandler('wg', 'WG')}
            items={wgDropdownItems.map((item) => item.label)}
            currentValue={dropdownItems.wg}
            onChangeValue={(value) => {
              const selected = wgDropdownItems.find((item) => item.label === value);
              setDropdownItems({
                ...dropdownItems,
                wg: value,
                wg_id: selected?.id || '',
              });
            }}
            width="w-[520px]"
          />
        </FormField>

        <FormField label="이해관계자분류" isRequired>
          <Dropdown
            label={labelHandler('stakeholderType', '이해관계자분류')}
            items={GD.STAKEHOLDER_TYPE}
            currentValue={dropdownItems.stakeholderType}
            onChangeValue={(value) =>
              setDropdownItems({ ...dropdownItems, stakeholderType: value })
            }
            width="w-[520px]"
          />
        </FormField>

        <FormField label="소속기관이름(영문)" isRequired>
          <Input
            name="affiliationName"
            className="w-[520px]"
            value={formData.affiliationName}
            onChange={(e) =>
              handleInputChange('affiliationName', e.target.value)
            }
          />
        </FormField>

        <FormField label="등록근거" isRequired>
          <Input
            name="registrationReason"
            className="w-[520px]"
            value={formData.registrationReason}
            onChange={(e) =>
              handleInputChange('registrationReason', e.target.value)
            }
          />
        </FormField>

        <FormField label="신청사유" isRequired>
          <Input
            name="applicationReason"
            className="w-[520px]"
            value={formData.applicationReason}
            onChange={(e) =>
              handleInputChange('applicationReason', e.target.value)
            }
          />
        </FormField>

        <FormField label="장기계획" isRequired>
          <Input
            name="longTermPlan"
            className="w-[520px]"
            value={formData.longTermPlan}
            onChange={(e) =>
              handleInputChange('longTermPlan', e.target.value)
            }
          />
        </FormField>
      </form>

      <BottomSection onSubmit={handleSubmit} isSubmitting={isSubmitting} />

      <MemberSearchModalContent
        isOpen={isMemberSearchModalOpen}
        onClose={() => setIsMemberSearchModalOpen(false)}
        onSelectMember={handleMemberSelect}
      />
    </div>
  );
};

export default GDCreate;
